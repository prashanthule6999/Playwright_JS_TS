const { POManager } = require('../../pageobject_js/POManager.js');
const { After, Before, AfterStep, Status } = require('@cucumber/cucumber');
const playwright = require('@playwright/test');

//Before({ tags: '@Validation' }, async function () {  
Before(async function () {
    console.log('START OF TEST EXECUTION....!!');
    const browser = await playwright.chromium.launch({ headless: false });
    const context = await browser.newContext();
    this.page = await context.newPage();
    this.poManager = new POManager(this.page);
});


AfterStep(async function (scenario) {
    if (scenario.result.status === Status.FAILED) {
        const screenshotPath = `screenshots/${scenario.pickle.name.replace(/\s+/g, '_')}_${Date.now()}.png`;
        await this.page.screenshot({ path: screenshotPath });
        console.log(`Screenshot taken for failed step: ${screenshotPath}`);
    }
});

After(async function () {
    console.log('END OF TEST EXECUTION....!!');
});