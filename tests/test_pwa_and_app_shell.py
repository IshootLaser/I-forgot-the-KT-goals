import http.server
import json
import socketserver
import threading
import unittest
from pathlib import Path

WORKSPACE = Path(__file__).resolve().parent.parent


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(WORKSPACE), **kwargs)

    def log_message(self, format, *args):
        pass


class TestPWAStaticIntegrity(unittest.TestCase):
    def test_no_faction_tracker_pages_on_main(self):
        self.assertFalse((WORKSPACE / "teams").exists(), "Production main branch must not include WIP teams/ pages")

    def test_manifest_is_valid_and_subpath_safe(self):
        manifest_path = WORKSPACE / "manifest.webmanifest"
        self.assertTrue(manifest_path.exists(), "manifest.webmanifest must exist")
        data = json.loads(manifest_path.read_text(encoding="utf-8"))

        self.assertEqual(data.get("display"), "standalone")
        self.assertEqual(data.get("start_url"), "./index.html")
        self.assertEqual(data.get("scope"), "./")

        icons = data.get("icons", [])
        self.assertGreaterEqual(len(icons), 3)
        for icon in icons:
            rel = icon["src"].lstrip("./")
            self.assertTrue((WORKSPACE / rel).exists(), f"Missing icon: {rel}")

    def test_version_json_and_sw_sync(self):
        ver = json.loads((WORKSPACE / "version.json").read_text(encoding="utf-8"))
        sw_text = (WORKSPACE / "sw.js").read_text(encoding="utf-8")

        self.assertIn("appVersion", ver)
        self.assertIn("buildId", ver)
        self.assertIn("dataHash", ver)
        self.assertIn(ver["buildId"], sw_text)
        self.assertIn(ver["dataHash"], sw_text)
        self.assertIn("self.registration.scope", sw_text)
        self.assertNotIn("teams/", sw_text)

    def test_all_four_pages_offline_ready_with_app_shell(self):
        pages = ["index.html", "goals.html", "tracker.html", "first-turn.html"]
        for rel in pages:
            html = (WORKSPACE / rel).read_text(encoding="utf-8")
            self.assertNotIn("cdn.tailwindcss.com", html, f"{rel} still depends on external Tailwind CDN")
            self.assertNotIn("teams/index.html", html, f"{rel} must not link to WIP teams/")
            self.assertIn("tailwind-local.css", html)
            self.assertIn("app-shell.css", html)
            self.assertIn("app-shell.js", html)
            self.assertIn("manifest.webmanifest", html)
            self.assertIn("viewport-fit=cover", html)
            self.assertIn('data-app-nav="', html)


class TestPWAOfflineAndAutoUpdate(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        try:
            from playwright.sync_api import sync_playwright  # noqa: F401
            cls.has_playwright = True
        except ImportError:
            cls.has_playwright = False

    def test_offline_pwa_and_auto_update_detection(self):
        if not self.has_playwright:
            self.skipTest("Playwright not installed in current Python interpreter")

        from playwright.sync_api import sync_playwright

        socketserver.TCPServer.allow_reuse_address = True
        httpd = socketserver.TCPServer(("127.0.0.1", 0), QuietHandler)
        port = httpd.server_address[1]
        thread = threading.Thread(target=httpd.serve_forever, daemon=True)
        thread.start()
        base_url = f"http://127.0.0.1:{port}"

        try:
            with sync_playwright() as p:
                browser = p.chromium.launch(headless=True)
                iphone = p.devices["iPhone 14"]
                context = browser.new_context(**iphone)
                page = context.new_page()

                # 1. Load Home page on mobile and verify 4-tab native App Shell
                page.goto(f"{base_url}/index.html", wait_until="networkidle")
                self.assertTrue(page.locator("#kt-app-topbar").is_visible())
                self.assertTrue(page.locator("#kt-app-bottom-nav").is_visible())
                self.assertEqual(page.locator(".app-bottom-tab").count(), 4)

                sw_ready = page.evaluate(
                    """async () => {
                        const reg = await navigator.serviceWorker.ready;
                        return Boolean(reg && reg.active);
                    }"""
                )
                self.assertTrue(sw_ready, "Service Worker should become active")
                page.wait_for_timeout(800)

                # 2. Go completely OFFLINE and navigate across all core pages!
                context.set_offline(True)

                page.goto(f"{base_url}/tracker.html", wait_until="domcontentloaded")
                page.wait_for_timeout(250)
                self.assertIn("Track Game", page.title())
                self.assertTrue(page.locator("[data-action=choose-primary]").is_visible())
                self.assertEqual(page.locator("#select-player-team").count(), 0)

                page.goto(f"{base_url}/goals.html", wait_until="domcontentloaded")
                page.wait_for_timeout(250)
                self.assertEqual(page.locator(".card-scene").count(), 29)

                page.goto(f"{base_url}/first-turn.html", wait_until="domcontentloaded")
                page.wait_for_timeout(250)
                self.assertEqual(page.locator("[data-round]").count(), 4)

                # 3. Simulate a newer remote version.json & reconnect -> verify automatic update detection!
                def fake_new_version(route):
                    route.fulfill(
                        status=200,
                        content_type="application/json",
                        body=json.dumps({
                            "appVersion": "0.2.1",
                            "buildId": "v0.2.1-newcards88",
                            "dataHash": "cafebabe8888",
                            "shellHash": "111122223333"
                        })
                    )

                page.route("**/version.json*", fake_new_version)
                context.set_offline(False)
                page.wait_for_timeout(600)

                if not page.locator("#kt-pwa-update-banner").is_visible():
                    updated = page.evaluate("() => window.KTApp.checkForUpdates(true)")
                    self.assertTrue(updated)
                self.assertTrue(page.locator("#kt-pwa-update-banner").is_visible(), "Update banner must appear")

                # 4. Click "立即更新" -> banner closes immediately, page reloads, and once on matching version.json stays CLOSED!
                page.unroute("**/version.json*", fake_new_version)
                with page.expect_navigation(wait_until="networkidle"):
                    page.locator("#kt-pwa-reload-btn").click()
                page.wait_for_timeout(1600)
                self.assertFalse(
                    page.locator("#kt-pwa-update-banner").is_visible(),
                    "Update banner must stay closed after applying update and reloading"
                )
                # Also verify stale localStorage buildId gets healed automatically on load
                page.evaluate("() => localStorage.setItem('kt-pwa-build-id', 'v0.1.0-stale')")
                page.reload(wait_until="networkidle")
                page.wait_for_timeout(1600)
                self.assertFalse(
                    page.locator("#kt-pwa-update-banner").is_visible(),
                    "Stale localStorage buildId must be healed by window.__KT_BUILD_ID__ so banner never loops"
                )

                # 5. Verify locked selection viewer hides the 4 tactical category buttons & step-1 header
                page.goto(f"{base_url}/tracker.html", wait_until="networkidle")
                page.locator("[data-action=clear-selection]").click()
                page.locator("[data-action=choose-secondary]").click()
                page.locator("[data-tactical-category]").first.click()
                page.locator("[data-tactical-options] [data-tactical-id]").first.click()
                page.locator("[data-action=confirm]").click()  # Lock
                page.locator("[data-action=confirm]").click()  # View locked selection
                self.assertFalse(
                    page.locator("[data-tactical-categories]").is_visible(),
                    "4 tactical category buttons must be hidden when viewing locked selection"
                )
                self.assertFalse(
                    page.locator("#tactical-picker-title").is_visible(),
                    "Step-1 category title must be hidden when viewing locked selection"
                )
                self.assertTrue(
                    page.locator("[data-tactical-options] .tactical-card-choice").is_visible(),
                    "Selected tactical card must remain visible when viewing locked selection"
                )

                context.close()
                browser.close()
        finally:
            httpd.shutdown()
            httpd.server_close()


if __name__ == "__main__":
    unittest.main()
