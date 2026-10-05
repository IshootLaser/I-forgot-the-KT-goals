import os
import sys
from playwright.sync_api import sync_playwright

def test_equipment_mobile():
    repo_root = os.path.abspath(os.path.dirname(os.path.dirname(__file__)))
    file_url = f"file://{repo_root}/teams/angels-of-death.html"
    
    with sync_playwright() as p:
        # Simulate iPhone 14 Pro Mobile Viewport
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(
            viewport={"width": 390, "height": 844},
            user_agent="Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15"
        )
        page = context.new_page()
        
        errors = []
        page.on("pageerror", lambda err: errors.append(str(err)))
        page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" and "ERR_INTERNET_DISCONNECTED" not in msg.text else None)
        
        print(f"Loading mobile view: {file_url}...")
        page.goto(file_url)
        page.wait_for_load_state("networkidle")
        
        if errors:
            print("Errors on page load:", errors)
            sys.exit(1)
            
        print("Page loaded cleanly on mobile viewport.")
        
        # 1. Verify Empty Equipment Banner
        empty_banner = page.locator(".equipment-empty-banner")
        assert empty_banner.is_visible(), "Empty equipment banner should be visible initially"
        print("Verified empty equipment banner is displayed.")
        
        # Screenshot 1: Mobile initial screen with empty banner
        sc1_path = "/home/wei/.gemini/antigravity-cli/brain/1d9c102a-0b2b-4b59-9284-76860b5962ec/equipment_mobile_1_empty.png"
        page.locator(".equipment-section").screenshot(path=sc1_path)
        print(f"Screenshot 1 saved: {sc1_path}")
        
        # 2. Click Empty Banner to Open Bottom Sheet Modal
        print("Tapping banner to open Equipment Bottom Sheet...")
        empty_banner.click()
        
        modal = page.locator(".equipment-sheet-modal")
        modal.wait_for(state="visible", timeout=3000)
        assert modal.is_visible(), "Equipment Bottom Sheet modal should be visible"
        print("Equipment Bottom Sheet opened successfully!")
        
        # Verify header & count badge
        count_badge = page.locator("#equipment-sheet-overlay .sheet-count-badge")
        print(f"Initial badge: {count_badge.text_content().strip()}")
        assert "0 / 4" in count_badge.text_content()
        
        # 3. Test Filter Tabs
        tab_faction = page.locator('.sheet-tab[data-sheet-filter="faction"]')
        tab_universal = page.locator('.sheet-tab[data-sheet-filter="universal"]')
        tab_all = page.locator('.sheet-tab[data-sheet-filter="all"]')
        
        tab_faction.click()
        faction_cards = page.locator(".sheet-item-card")
        f_count = faction_cards.count()
        print(f"Faction filter count: {f_count}")
        assert f_count == 4, f"Expected 4 faction equipments, got {f_count}"
        
        # 4. Select an item in Faction (e.g. 偏移肩盾)
        first_faction = faction_cards.first
        print(f"Selecting faction item: {first_faction.locator('.sheet-item-name').text_content().strip()}")
        first_faction.click()
        assert "is-selected" in first_faction.get_attribute("class")
        
        # Switch to Universal tab and select another item
        tab_universal.click()
        univ_cards = page.locator(".sheet-item-card")
        u_count = univ_cards.count()
        print(f"Universal filter count: {u_count}")
        assert u_count == 11, f"Expected 11 universal equipments, got {u_count}"
        
        first_univ = univ_cards.first
        print(f"Selecting universal item: {first_univ.locator('.sheet-item-name').text_content().strip()}")
        first_univ.click()
        assert "is-selected" in first_univ.get_attribute("class")
        
        # Verify count badge is now 2/4
        badge_text = page.locator("#equipment-sheet-overlay .sheet-count-badge").text_content().strip()
        print(f"Badge after 2 selections: {badge_text}")
        assert "2 / 4" in badge_text
        
        # Switch back to All tab
        tab_all.click()
        
        # Screenshot 2: Mobile Bottom Sheet with selections
        sc2_path = "/home/wei/.gemini/antigravity-cli/brain/1d9c102a-0b2b-4b59-9284-76860b5962ec/equipment_mobile_2_modal.png"
        page.screenshot(path=sc2_path)
        print(f"Screenshot 2 saved: {sc2_path}")
        
        # 5. Click Done
        done_btn = page.locator('[data-sheet-action="done"]')
        print("Clicking Done...")
        done_btn.click()
        
        # Verify modal closes
        assert not page.locator(".equipment-sheet-overlay").is_visible(), "Modal should be closed"
        
        # 6. Verify Main Screen now displays the 2 equipped cards + Add slot button
        equipped_cards = page.locator(".equipped-card")
        assert equipped_cards.count() == 2, f"Expected 2 equipped cards, got {equipped_cards.count()}"
        
        add_slot_btn = page.locator(".equipment-add-slot-btn")
        assert add_slot_btn.is_visible(), "Add slot button should be visible when < 4 items"
        print("Verified 2 equipped cards and add slot button rendered on main screen.")
        
        # Screenshot 3: Main Screen with equipped cards
        sc3_path = "/home/wei/.gemini/antigravity-cli/brain/1d9c102a-0b2b-4b59-9284-76860b5962ec/equipment_mobile_3_equipped.png"
        page.locator(".equipment-section").screenshot(path=sc3_path)
        print(f"Screenshot 3 saved: {sc3_path}")
        
        # 7. Test Quick Remove (✕)
        remove_btn = equipped_cards.first.locator(".btn-remove-eq")
        print("Clicking ✕ on first equipped card...")
        remove_btn.click()
        
        # Verify 1 card remains
        remaining_cards = page.locator(".equipped-card")
        assert remaining_cards.count() == 1, f"Expected 1 card remaining, got {remaining_cards.count()}"
        print("Quick remove successfully removed the equipment card!")
        
        browser.close()
        print("ALL MOBILE EQUIPMENT TESTS PASSED PERFECTLY!")

if __name__ == "__main__":
    test_equipment_mobile()
