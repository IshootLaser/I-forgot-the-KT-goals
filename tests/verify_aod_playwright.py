import os
import sys
import time
from playwright.sync_api import sync_playwright

def test_aod_ui():
    repo_root = os.path.abspath(os.path.dirname(os.path.dirname(__file__)))
    file_url = f"file://{repo_root}/teams/angels-of-death.html"
    
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page(viewport={"width": 1280, "height": 1800})
        
        errors = []
        page.on("pageerror", lambda err: errors.append(str(err)))
        page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" and "ERR_INTERNET_DISCONNECTED" not in msg.text else None)
        
        print(f"Navigating to {file_url}...")
        page.goto(file_url)
        page.wait_for_load_state("networkidle")
        
        if errors:
            print("Console/Page errors detected:", errors)
            sys.exit(1)
            
        print("Page loaded successfully without console errors.")
        
        # 1. Check CP initial value (3)
        cp_val = page.locator('[data-res-id$="-cp"] .res-value').text_content().strip()
        print(f"Initial CP: {cp_val}")
        assert cp_val == "3", f"Expected CP=3, got {cp_val}"
        
        # 2. Check 4-box turn counters in firefight ploys
        ff_ploys = page.locator(".ploy-group:has-text('交战计谋') .ploy-card")
        assert ff_ploys.count() > 0, "No firefight ploys found!"
        first_ff = ff_ploys.first
        
        turn_boxes = first_ff.locator(".turn-box")
        assert turn_boxes.count() == 4, f"Expected 4 turn boxes, found {turn_boxes.count()}"
        print(f"Verified {turn_boxes.count()} turn boxes (TP 1 to TP 4).")
        
        # Check TP 1 is currently active class
        assert "is-current-tp" in turn_boxes.nth(0).get_attribute("class"), "TP 1 should have is-current-tp"
        assert "is-current-tp" not in turn_boxes.nth(1).get_attribute("class"), "TP 2 should NOT have is-current-tp"
        
        # 3. Test Firefight Plus button
        plus_btn = first_ff.locator(".btn-ff-plus")
        minus_btn = first_ff.locator(".btn-ff-minus")
        
        assert minus_btn.is_disabled(), "Minus button should be disabled initially when count is 0"
        
        print("Clicking + button on Firefight Ploy...")
        plus_btn.click()
        
        # Verify TP 1 count is now 1, and CP is now 2
        count_tp1 = turn_boxes.nth(0).locator(".turn-box-count").text_content().strip()
        cp_after_plus = page.locator('[data-res-id$="-cp"] .res-value').text_content().strip()
        print(f"After +: TP 1 count = {count_tp1}, CP = {cp_after_plus}")
        assert count_tp1 == "1", f"Expected TP 1 count=1, got {count_tp1}"
        assert cp_after_plus == "2", f"Expected CP=2, got {cp_after_plus}"
        assert not minus_btn.is_disabled(), "Minus button should now be enabled"
        
        # 4. Test Firefight Minus button (Regret / Undo)
        print("Clicking - button to regret/refund CP...")
        minus_btn.click()
        count_tp1_after_minus = turn_boxes.nth(0).locator(".turn-box-count").text_content().strip()
        cp_after_minus = page.locator('[data-res-id$="-cp"] .res-value').text_content().strip()
        print(f"After -: TP 1 count = {count_tp1_after_minus}, CP = {cp_after_minus}")
        assert count_tp1_after_minus == "0", f"Expected TP 1 count=0, got {count_tp1_after_minus}"
        assert cp_after_minus == "3", f"Expected CP=3, got {cp_after_minus}"
        assert minus_btn.is_disabled(), "Minus button should be disabled again"
        
        # 5. Test Strategic Ploy Toggle & Refund
        strat_btn = page.locator(".ploy-group:has-text('战略计谋') .ploy-use-btn").first
        print("Clicking Strategic Ploy to activate...")
        strat_btn.click()
        cp_after_strat = page.locator('[data-res-id$="-cp"] .res-value').text_content().strip()
        print(f"After Strategic Ploy activate: CP = {cp_after_strat}")
        assert cp_after_strat == "2", f"Expected CP=2, got {cp_after_strat}"
        assert "is-active" in strat_btn.get_attribute("class")
        
        print("Clicking Strategic Ploy again to regret/deactivate...")
        strat_btn.click()
        cp_refunded = page.locator('[data-res-id$="-cp"] .res-value').text_content().strip()
        print(f"After Strategic Ploy deactivate: CP = {cp_refunded}")
        assert cp_refunded == "3", f"Expected CP=3, got {cp_refunded}"
        assert "is-active" not in strat_btn.get_attribute("class")
        
        # 6. Test Operative Character Resource Toggle (钢铁光环: 每场一次)
        captain_ability_btn = page.locator("button.ability-toggle-btn:has-text('钢铁光环')")
        assert captain_ability_btn.count() > 0, "Captain ability button (钢铁光环) not found!"
        print(f"Initial Captain Ability: {captain_ability_btn.text_content().strip()}")
        assert "is-ready" in captain_ability_btn.get_attribute("class")
        
        captain_ability_btn.click()
        print(f"After click: {captain_ability_btn.text_content().strip()}")
        assert "is-spent" in captain_ability_btn.get_attribute("class")
        
        # 7. Advance TP to 2 and check that turn box moves and per-turn resets
        page.on("dialog", lambda dialog: dialog.accept())
        adv_tp_btn = page.locator("#btn-advance-tp")
        print("Advancing to TP 2...")
        adv_tp_btn.click()
        
        tp_text = page.locator("#tp-display").text_content().strip()
        print(f"Turning point display: {tp_text}")
        assert "TP 2" in tp_text
        
        # Re-check turn boxes
        turn_boxes_tp2 = first_ff.locator(".turn-box")
        assert "is-current-tp" in turn_boxes_tp2.nth(1).get_attribute("class"), "TP 2 should now have is-current-tp"
        assert "is-current-tp" not in turn_boxes_tp2.nth(0).get_attribute("class"), "TP 1 should not have is-current-tp"
        
        # Per-game ability should STILL be spent!
        captain_ability_tp2 = page.locator("button.ability-toggle-btn:has-text('钢铁光环')")
        assert "is-spent" in captain_ability_tp2.get_attribute("class"), "Per-game ability should stay spent across turns!"
        print("Verified per-game ability (钢铁光环) stays spent in TP 2!")
        
        # Take screenshot of Firefight Ploys
        screenshot_path = "/home/wei/.gemini/antigravity-cli/brain/1d9c102a-0b2b-4b59-9284-76860b5962ec/firefight_ploys_verified.png"
        page.locator(".ploys-section").screenshot(path=screenshot_path)
        print(f"Saved screenshot to {screenshot_path}")
        
        browser.close()
        print("ALL TESTS PASSED PERFECTLY!")

if __name__ == "__main__":
    test_aod_ui()
