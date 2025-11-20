from playwright.sync_api import sync_playwright

def verify_frontend():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # Go to Home
        print("Navigating to Home...")
        page.goto("http://localhost:3000")
        page.wait_for_load_state('networkidle')
        page.screenshot(path="verification/home.png", full_page=True)
        print("Home screenshot taken.")

        # Go to Blog
        print("Navigating to Blog...")
        page.goto("http://localhost:3000/blog")
        page.wait_for_load_state('networkidle')
        page.screenshot(path="verification/blog.png", full_page=True)
        print("Blog screenshot taken.")

        browser.close()

if __name__ == "__main__":
    verify_frontend()
