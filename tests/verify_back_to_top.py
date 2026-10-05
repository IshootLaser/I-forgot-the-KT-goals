import os
import sys
import time
from playwright.sync_api import sync_playwright

def test_back_to_top():
    repo_root = os.path.abspath(os.path.dirname(os.path.dirname(__file__)))
    file_url = f"file://{repo_root}/teams/angels-of-death.html"
    
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page(viewport={"width": 1280, "height": 800})
        
        print(f"Opening {file_url}...")
        page.goto(file_url)
        page.wait_for_load_state("networkidle")
        
        # 1. Scroll down
        print("Scrolling down 1000px...")
        page.evaluate("window.scrollTo(0, 1000)")
        page.wait_for_timeout(300)
        
        scroll_y_before = page.evaluate("window.scrollY")
        print(f"Scroll Y before click: {scroll_y_before}")
        assert scroll_y_before >= 800, f"Expected scrollY >= 800, got {scroll_y_before}"
        
        # 2. Click back-to-top button
        btn = page.locator("[data-back-to-top]")
        assert btn.is_visible(), "Back to top button must be visible"
        print("Clicking back-to-top button...")
        btn.click()
        
        # Wait for smooth scroll
        page.wait_for_timeout(1000)
        
        scroll_y_after = page.evaluate("window.scrollY")
        print(f"Scroll Y after click: {scroll_y_after}")
        assert scroll_y_after == 0, f"Expected scrollY == 0, got {scroll_y_after}"
        
        print("Back to top button scrolled to top successfully!")
        browser.close()

if __name__ == "__main__":
    test_back_to_top()
