const { test, expect, console } = require('@playwright/test')

test.describe.configure({ mode: 'parallel' })
test('Pop-ups & Frame Validations', async ({ page }) => {

    // Navigating backward and forward
    // await page.goto("https://www.google.com/");
    // await page.goto("https://in.linkedin.com/");
    // await page.goBack();
    // await page.goForward();

    // Validating Visibility
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    await expect(page.locator('#displayed-text')).toBeVisible();
    await page.locator('#hide-textbox').click();
    await expect(page.locator('#displayed-text')).toBeHidden();

    // Handling Pop-ups
    page.on('dialog', dialog => dialog.accept());
    await page.locator('#confirmbtn').click();

    // Perform Mouse Hover
    await page.locator("#mousehover").hover();

    // Handling frames (Switching to Child Frame)
    const framePage = page.frameLocator('#courses-iframe');
    await framePage.locator('li a[href="lifetime-access"]:visible').click();
    const text = await framePage.locator('.text h2').textContent();
    //console.log(text.split(' ')[1]);

    // Switching back to parent frame
    await page.locator('[value="radio3"]').check();
    await page.pause();
});

test('Screenshot Validations', async ({ page }) => {

    // Validating Visibility
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    await expect(page.locator('#displayed-text')).toBeVisible();
    await page.locator('#displayed-text').screenshot({ path: 'ElementLevelScreenshot.jpg' });
    await page.locator('#hide-textbox').click();
    await page.screenshot({ path: 'PageLevelScreenshot.jpg' });
    await expect(page.locator('#displayed-text')).toBeHidden();

});

test('Visual Comparison', async ({ page }) => {

    // Validating Visibility
    await page.goto('https://www.google.co.in/');
    await page.waitForLoadState('load');
    expect(await page.screenshot()).toMatchSnapshot('/home/runner/work/Playwright_JS_TS/Playwright_JS_TS/tests/MoreValidations.spec.js-snapshots/Landing.png');

});
