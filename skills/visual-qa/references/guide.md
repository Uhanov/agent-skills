# Browser protocol
Use isolated browser contexts and stable test data. Match OS, browser version, fonts, viewport and device scale between baseline and candidate. Use role/label locators and retrying assertions. In Playwright, use toHaveScreenshot for stable visual snapshots; review new baselines before accepting. Mask only known volatile regions, never the subject of the test. Capture console errors, page errors and relevant failed requests separately; third-party noise is not automatically a product defect.
## Matrix
Cover desktop and mobile, primary interaction, long text, loading/error/empty states, overlays, focus, scroll and safe areas where relevant. Check document overflow but distinguish intentional horizontal regions. For canvas games, inspect rendered frames and test input/state independently.
## Finding format
Severity (blocker/major/minor), route/state, viewport, steps, expected, actual, screenshot or trace, reproducibility. If no image viewer exists, mark visual judgment unavailable. Keep artifacts local unless sharing is authorized.
## Sources
- https://playwright.dev/docs/best-practices
- https://playwright.dev/docs/test-snapshots
