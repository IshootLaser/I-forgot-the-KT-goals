import os
import sys
import time
from playwright.sync_api import sync_playwright

SCREENSHOTS_DIR = "/home/wei/.gemini/antigravity-cli/brain/1d9c102a-0b2b-4b59-9284-76860b5962ec/qa_screenshots"

def run_qa():
    repo_root = os.path.abspath(os.path.dirname(os.path.dirname(__file__)))
    errors_by_page = {}
    
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        
        # -------------------------------------------------------------
        # PAGE 1: index.html (Home / Secret Mission Picker)
        # -------------------------------------------------------------
        print("\n================== TESTING index.html ==================")
        page_errors = []
        page = browser.new_page(viewport={"width": 1280, "height": 900})
        page.on("pageerror", lambda err: page_errors.append(f"PageError: {err}"))
        page.on("console", lambda msg: page_errors.append(f"Console: {msg.text}") if msg.type == "error" and "ERR_INTERNET_DISCONNECTED" not in msg.text else None)
        
        url = f"file://{repo_root}/index.html"
        page.goto(url)
        page.wait_for_load_state("networkidle")
        page.screenshot(path=f"{SCREENSHOTS_DIR}/01_index_desktop.png", full_page=True)
        print("  -> Captured 01_index_desktop.png")
        
        # Interactive check: Primary choose button
        primary_btn = page.locator("[data-action=choose-primary]")
        if primary_btn.is_visible():
            primary_btn.click()
            page.wait_for_timeout(200)
            # Pick first primary card
            first_choice = page.locator(".primary-card-choice").first
            if first_choice.is_visible():
                first_choice.click()
                page.wait_for_timeout(200)
                print("  -> Selected primary mission card successfully")
        
        # Mobile view for index.html
        m_ctx = browser.new_context(viewport={"width": 390, "height": 844})
        m_page = m_ctx.new_page()
        m_page.goto(url)
        m_page.wait_for_load_state("networkidle")
        m_page.screenshot(path=f"{SCREENSHOTS_DIR}/02_index_mobile.png", full_page=True)
        print("  -> Captured 02_index_mobile.png")
        m_page.close()
        m_ctx.close()
        
        errors_by_page["index.html"] = page_errors
        page.close()

        # -------------------------------------------------------------
        # PAGE 2: tracker.html (Dual-Team & Missions Tracker)
        # -------------------------------------------------------------
        print("\n================= TESTING tracker.html =================")
        page_errors = []
        page = browser.new_page(viewport={"width": 1366, "height": 1000})
        page.on("pageerror", lambda err: page_errors.append(f"PageError: {err}"))
        page.on("console", lambda msg: page_errors.append(f"Console: {msg.text}") if msg.type == "error" and "ERR_INTERNET_DISCONNECTED" not in msg.text else None)
        
        url = f"file://{repo_root}/tracker.html"
        page.goto(url)
        page.wait_for_load_state("networkidle")
        page.screenshot(path=f"{SCREENSHOTS_DIR}/03_tracker_desktop_split.png")
        print("  -> Captured 03_tracker_desktop_split.png")
        
        # Test Switching views: Player vs Opponent vs Split
        btn_view_player = page.locator('[data-match-view="player"]')
        btn_view_opp = page.locator('[data-match-view="opponent"]')
        btn_view_split = page.locator('[data-match-view="split"]')
        
        if btn_view_player.is_visible():
            btn_view_player.click()
            page.wait_for_timeout(200)
            page.screenshot(path=f"{SCREENSHOTS_DIR}/04_tracker_player_view.png")
            print("  -> Switched to Player View, captured 04_tracker_player_view.png")
            
        if btn_view_opp.is_visible():
            btn_view_opp.click()
            page.wait_for_timeout(200)
            print("  -> Switched to Opponent View successfully")
            
        if btn_view_split.is_visible():
            btn_view_split.click()
            page.wait_for_timeout(200)
            print("  -> Switched back to Split View successfully")

        # Test Tab Switching: Match vs Missions
        tab_missions = page.locator('[data-tracker-tab="missions"]')
        if tab_missions.is_visible():
            tab_missions.click()
            page.wait_for_timeout(300)
            page.screenshot(path=f"{SCREENSHOTS_DIR}/05_tracker_missions_tab.png")
            print("  -> Switched to Secret Missions tab, captured 05_tracker_missions_tab.png")
            
        tab_match = page.locator('[data-tracker-tab="match"]')
        if tab_match.is_visible():
            tab_match.click()
            page.wait_for_timeout(200)
            print("  -> Switched back to Match tab successfully")

        # Test Mobile view on tracker.html
        m_ctx = browser.new_context(viewport={"width": 390, "height": 844})
        m_page = m_ctx.new_page()
        m_page.goto(url)
        m_page.wait_for_load_state("networkidle")
        m_page.screenshot(path=f"{SCREENSHOTS_DIR}/06_tracker_mobile.png")
        print("  -> Captured 06_tracker_mobile.png")
        m_page.close()
        m_ctx.close()

        errors_by_page["tracker.html"] = page_errors
        page.close()

        # -------------------------------------------------------------
        # PAGE 3: teams/index.html (Factions Directory)
        # -------------------------------------------------------------
        print("\n=============== TESTING teams/index.html ===============")
        page_errors = []
        page = browser.new_page(viewport={"width": 1280, "height": 900})
        page.on("pageerror", lambda err: page_errors.append(f"PageError: {err}"))
        page.on("console", lambda msg: page_errors.append(f"Console: {msg.text}") if msg.type == "error" and "ERR_INTERNET_DISCONNECTED" not in msg.text else None)
        
        url = f"file://{repo_root}/teams/index.html"
        page.goto(url)
        page.wait_for_load_state("networkidle")
        page.screenshot(path=f"{SCREENSHOTS_DIR}/07_teams_index_desktop.png")
        print("  -> Captured 07_teams_index_desktop.png")
        
        # Test Search
        search_input = page.locator("#team-search-input")
        if search_input.is_visible():
            search_input.fill("Kasrkin")
            page.wait_for_timeout(200)
            page.screenshot(path=f"{SCREENSHOTS_DIR}/08_teams_index_search.png")
            print("  -> Searched 'Kasrkin', captured 08_teams_index_search.png")
            search_input.fill("")
            page.wait_for_timeout(200)
            
        # Test Archetype Pill Filter
        pill = page.locator("[data-arc-filter]").nth(1)
        if pill.is_visible():
            pill.click()
            page.wait_for_timeout(200)
            print(f"  -> Clicked archetype filter: {pill.text_content().strip()}")
            page.screenshot(path=f"{SCREENSHOTS_DIR}/09_teams_index_filter.png")
            print("  -> Captured 09_teams_index_filter.png")

        errors_by_page["teams/index.html"] = page_errors
        page.close()

        # -------------------------------------------------------------
        # PAGE 4 & 5+: ALL 48 FACTION TRACKER PAGES in teams/*.html
        # -------------------------------------------------------------
        print("\n============= TESTING ALL FACTION PAGES IN teams/*.html =============")
        import glob
        team_files = sorted(glob.glob(f"{repo_root}/teams/*.html"))
        
        for tf in team_files:
            fname = os.path.basename(tf)
            if fname == "index.html":
                continue
            
            p_errors = []
            pg = browser.new_page(viewport={"width": 1280, "height": 900})
            pg.on("pageerror", lambda err, pe=p_errors: pe.append(f"PageError: {err}"))
            pg.on("console", lambda msg, pe=p_errors: pe.append(f"Console: {msg.text}") if msg.type == "error" and "ERR_INTERNET_DISCONNECTED" not in msg.text else None)
            
            f_url = f"file://{tf}"
            pg.goto(f_url)
            pg.wait_for_load_state("domcontentloaded")
            
            # Check container rendered
            board = pg.locator("#single-team-container .team-board")
            if not board.is_visible():
                p_errors.append(f"Team board not visible for {fname}")
                
            if fname in ["angels-of-death.html", "kasrkin.html", "farstalker-kinband.html", "novitiates.html"]:
                ss_name = f"faction_{fname.replace('.html', '')}.png"
                pg.screenshot(path=f"{SCREENSHOTS_DIR}/{ss_name}", full_page=True)
                print(f"  -> Captured {ss_name}")
                
            errors_by_page[f"teams/{fname}"] = p_errors
            pg.close()
            
        browser.close()

    print("\n================== QA SUMMARY ==================")
    for pg, errs in errors_by_page.items():
        print(f"[{pg}] Errors: {len(errs)}")
        for e in errs:
            print(f"   ! {e}")

if __name__ == "__main__":
    run_qa()
