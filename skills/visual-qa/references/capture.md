# capture

Freeze data, viewport, browser, OS, fonts, locale and device scale for comparable screenshots. Wait for app-specific readiness and fonts; avoid fixed sleeps. Playwright example: await page.getByRole('heading',{name:'Settings'}).waitFor(); await page.evaluate(()=>document.fonts.ready); await expect(page).toHaveScreenshot('settings.png');. Disable animation only when motion is not under test. Review baseline changes manually; never update snapshots just to pass. Source: https://playwright.dev/docs/test-snapshots
