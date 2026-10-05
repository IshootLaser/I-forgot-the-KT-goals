#!/usr/bin/env python3
"""
Playwright User Experience & Rule Verification Tests for Kill Team Faction Trackers.
Tests dual-team match tracking, resource spending, strategy/firefight ploys,
operative wound steppers, injury penalties, order/activation toggles, TP advancement,
and responsive mobile/desktop ergonomics.
"""

import http.server
import socketserver
import threading
import time
import os
import sys
from playwright.sync_api import sync_playwright

WORKSPACE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=WORKSPACE, **kwargs)
    def log_message(self, format, *args):
        pass

def start_server(port=8901):
    httpd = socketserver.TCPServer(("127.0.0.1", port), QuietHandler)
    thread = threading.Thread(target=httpd.serve_forever, daemon=True)
    thread.start()
    return httpd

def run_tests():
    PORT = 8901
    httpd = start_server(PORT)
    BASE_URL = f"http://127.0.0.1:{PORT}"

    print(f"[TEST RUNNER] Starting Kill Team Tracker verification at {BASE_URL}")

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        iphone = p.devices['iPhone 14']

        # ------------------------------------------------------------------
        # 1. Test Factions Catalog (teams/index.html)
        # ------------------------------------------------------------------
        print("\n[TEST 1] Verifying Factions Directory (teams/index.html)...")
        page = browser.new_page(viewport={"width": 1280, "height": 900})
        page.goto(f"{BASE_URL}/teams/index.html", wait_until="networkidle")
        assert "杀戮小队阵营目录" in page.title() or "Kill Team" in page.title()

        cards = page.locator(".faction-card")
        total_cards = cards.count()
        print(f"  -> Total rendered faction cards: {total_cards}")
        assert total_cards == 48, f"Expected 48 faction cards, got {total_cards}"

        # Test search filter
        search = page.locator("#faction-search")
        search.fill("Kasrkin")
        page.wait_for_timeout(200)
        visible_after_search = page.locator(".faction-card:visible").count()
        print(f"  -> Search 'Kasrkin': {visible_after_search} card(s) visible")
        assert visible_after_search == 1

        search.fill("死亡天使")
        page.wait_for_timeout(200)
        visible_after_search = page.locator(".faction-card:visible").count()
        print(f"  -> Search '死亡天使': {visible_after_search} card(s) visible")
        assert visible_after_search == 1

        search.fill("")
        page.wait_for_timeout(200)
        assert page.locator(".faction-card:visible").count() == 48
        page.close()

        # ------------------------------------------------------------------
        # 2. Test Dual-Team Match Tracker on Desktop (tracker.html)
        # ------------------------------------------------------------------
        print("\n[TEST 2] Verifying Dual-Team Match Tracker (tracker.html)...")
        page = browser.new_page(viewport={"width": 1280, "height": 900})
        # Clear localStorage before test
        page.goto(f"{BASE_URL}/tracker.html", wait_until="networkidle")
        page.evaluate("() => localStorage.clear()")
        page.reload(wait_until="networkidle")

        # Verify default teams selected
        player_sel = page.locator("#select-player-team")
        opp_sel = page.locator("#select-opponent-team")
        assert player_sel.is_visible()
        assert opp_sel.is_visible()

        # Select Angels of Death vs Kasrkin
        player_sel.select_option("angels-of-death")
        opp_sel.select_option("kasrkin")
        page.wait_for_timeout(300)

        # Check TP controls
        tp_display = page.locator("#tp-display")
        assert "TP 1 / 4" in tp_display.text_content()

        # Check initial CP for both teams (default 3 in KT24)
        player_cp = page.locator('.player-board .res-card[data-res-id="angels-of-death-cp"] [data-res-value]')
        opp_cp = page.locator('.opponent-board .res-card[data-res-id="kasrkin-cp"] [data-res-value]')
        print(f"  -> Player CP: {player_cp.text_content()}, Opponent CP: {opp_cp.text_content()}")
        assert player_cp.text_content() == "3"
        assert opp_cp.text_content() == "3"

        # Test spending CP via Strategy Ploy
        print("  -> Testing Strategy Ploy activation & CP deduction...")
        strat_btn = page.locator('.player-board .ploy-group:has-text("战略计谋") .ploy-use-btn').first
        strat_btn.click()
        page.wait_for_timeout(200)
        assert player_cp.text_content() == "2", "CP must decrease from 3 to 2"
        assert "is-active" in strat_btn.get_attribute("class"), "Button must show active state"

        # Test Opponent Spending (Firefight ploy or CP decrement)
        print("  -> Testing Opponent spending tracking...")
        opp_cp_minus = page.locator('.opponent-board .res-card[data-res-id$="-cp"] button[data-action="res-minus"]')
        opp_cp_minus.click()
        page.wait_for_timeout(200)
        assert opp_cp.text_content() == "2", "Opponent CP must decrease to 2"

        # Verify Operatives are Datacards with NO in-game wound/order/activation toggles
        print("  -> Verifying Operative datacards (No wound, order, activation, injured, or dead toggles)...")
        first_op = page.locator('.player-board .op-card').first
        assert first_op.locator(".op-status-pills").count() == 0, "No status pills"
        assert first_op.locator(".op-status-toggles").count() == 0, "No status toggle row"
        
        # Verify stats and weapons are present for reference
        assert first_op.locator('.op-stat-box').count() == 4
        assert first_op.locator('.op-weapons-table').is_visible()

        # Test Turning Point Advancement
        print("  -> Testing Turning Point advance (TP 1 -> TP 2)...")
        page.once("dialog", lambda dialog: dialog.accept())
        page.locator("#btn-advance-tp").click()
        page.wait_for_timeout(300)

        # In TP 2:
        # CP does NOT auto-increment (Player remains 2, Opponent remains 2)
        assert "TP 2 / 4" in page.locator("#tp-display").text_content()
        assert player_cp.text_content() == "2", "CP does not auto-increment in KT2024"
        assert opp_cp.text_content() == "2", "Opponent CP does not auto-increment in KT2024"

        # Strategy ploy should have reset
        assert "is-active" not in strat_btn.get_attribute("class"), "Strategy ploys must reset on new TP"

        # Test Persistence across page reload
        print("  -> Testing state persistence across reload...")
        page.reload(wait_until="networkidle")
        assert "TP 2 / 4" in page.locator("#tp-display").text_content()
        assert player_cp.text_content() == "2"
        assert opp_cp.text_content() == "2"
        print("  -> Desktop dual-team match tracker test passed OK.")
        page.close()

        # ------------------------------------------------------------------
        # 3. Test Mobile UX & Ergonomics (iPhone 14 viewport)
        # ------------------------------------------------------------------
        print("\n[TEST 3] Verifying Mobile Touch Ergonomics (iPhone 14)...")
        m_ctx = browser.new_context(**iphone)
        m_page = m_ctx.new_page()
        m_page.goto(f"{BASE_URL}/tracker.html", wait_until="networkidle")

        # View tabs should be easy to click
        player_tab = m_page.locator('button[data-match-view="player"]')
        opp_tab = m_page.locator('button[data-match-view="opponent"]')
        split_tab = m_page.locator('button[data-match-view="split"]')

        # Check button heights on mobile for finger ergonomics
        box = player_tab.bounding_box()
        assert box["height"] >= 30, f"Button height {box['height']} too small for touch"

        # Click Opponent View tab
        opp_tab.click()
        m_page.wait_for_timeout(200)
        assert m_page.locator(".opponent-board").is_visible()

        # Click Player View tab
        player_tab.click()
        m_page.wait_for_timeout(200)
        assert m_page.locator(".player-board").is_visible()

        # Verify operative datacard displays cleanly on mobile without clutter
        m_op = m_page.locator(".player-board .op-card").first
        assert m_op.locator(".op-status-pills").count() == 0, "No status pills"
        assert m_op.locator(".op-status-toggles").count() == 0, "No status toggle row"
        op_box = m_op.bounding_box()
        assert op_box["width"] > 200, "Operative card should be well-sized on mobile"

        print("  -> Mobile ergonomics verified OK.")
        m_page.close()

        # ------------------------------------------------------------------
        # 4. Test Standalone Team Page (teams/angels-of-death.html)
        # ------------------------------------------------------------------
        print("\n[TEST 4] Verifying Standalone Team Page (teams/angels-of-death.html)...")
        s_page = browser.new_page(viewport={"width": 1280, "height": 900})
        s_page.goto(f"{BASE_URL}/teams/angels-of-death.html", wait_until="networkidle")
        assert "死亡天使" in s_page.title()
        assert s_page.locator("#single-team-container").is_visible()
        assert s_page.locator('.op-card').count() >= 4

        # Test local CP stepper on standalone page
        cp_val = s_page.locator('.res-card[data-res-id$="-cp"] [data-res-value]')
        assert cp_val.text_content() == "3"
        s_page.locator('.res-card[data-res-id$="-cp"] button[data-action="res-plus"]').click()
        s_page.wait_for_timeout(150)
        assert cp_val.text_content() == "4"

        # Verify VP is NOT tracked on faction page per directive
        print("  -> Verifying VP is omitted from faction page...")
        assert s_page.locator('.res-card[data-res-id$="-vp"]').count() == 0, "VP must not be tracked on faction pages"

        # Verify Angels of Death Ploys & Language Consistency
        print("  -> Verifying Angels of Death authentic ploys and language consistency...")
        ploy_cards = s_page.locator('.ploys-section .ploy-card')
        ploy_titles = [ploy_cards.nth(i).locator('.ploy-title').text_content() for i in range(ploy_cards.count())]
        print(f"  -> All Ploy titles: {ploy_titles}")
        assert "战斗条令" in ploy_titles
        assert "他们无所畏惧" in ploy_titles
        assert "灵活战术" in ploy_titles
        assert "不屈不挠" in ploy_titles
        assert "调整条令" in ploy_titles
        assert "超人体格" in ploy_titles
        assert "震慑突袭" in ploy_titles
        assert "复仇之怒" in ploy_titles

        # Check that ploy descriptions are also in Chinese matching title
        doctrine_card = s_page.locator('.ploy-card[data-ploy-id="aod_combat_doctrine"]')
        doctrine_desc = doctrine_card.locator('.ploy-desc').text_content()
        assert "毁灭条令" in doctrine_desc and "战术条令" in doctrine_desc and "突击条令" in doctrine_desc, "Description must be in Chinese matching title"

        # Check Option Pickers & Equipment Section
        assert s_page.locator('.option-pickers-section').is_visible(), "Chapter tactics option pickers must be visible"
        assert s_page.locator('.equipment-section').is_visible(), "Equipment section must be visible"

        print("  -> Standalone team page and golden template verified OK.")
        s_page.close()

        browser.close()

    print("\n=======================================================")
    print(" [ALL FACTION TRACKER TESTS PASSED SUCCESSFULLY!] ")
    print("=======================================================")

if __name__ == "__main__":
    run_tests()
