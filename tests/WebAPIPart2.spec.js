const { test, expect } = require('@playwright/test');
let webContext;

test.beforeAll(async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();

    //Locators
    const email_field = page.locator('#userEmail');
    const password_field = page.locator('#userPassword');
    const login_Btn = page.locator('#login');

    //Data
    const email_id = 'prashant2025@gmail.com';
    const password = 'Prashant@2025';
    const app_url = 'https://rahulshettyacademy.com/client';

    //Page-1
    page.goto(app_url);
    await email_field.fill(email_id);
    await password_field.fill(password);
    await login_Btn.click();
    await page.waitForLoadState('networkidle');

    await context.storageState({ path: 'state.json' });
    webContext = await browser.newContext({ storageState: 'state.json' });
});

test('Client App Playwright Test', async () => {

    const page = await webContext.newPage();
    
    const app_url = 'https://rahulshettyacademy.com/client';
    await page.goto(app_url);

    //locators
    const products_List = page.locator('div.card-body');
    const cart_Btn = page.locator('[routerlink*="cart"]');
    const added_Cart_Items = page.locator('.cart .items');
    const checkout_Btn = page.locator('text=Checkout');
    const checkout_email_confirmation = page.locator('.user__name label');
    const country_dropDown = page.locator('[placeholder*="Country"]');
    const country_dropDown_Option = page.locator('section.ta-results');

    //Data
    const email_id = 'prashant2025@gmail.com';
    const productToBuy = 'ADIDAS ORIGINAL';
    const country = 'India';

    //Page-1
    await page.waitForLoadState('networkidle');
    for (let i = 0; i < await products_List.count(); i++) {
        const product = await products_List.nth(i).locator('h5 b').textContent();
        if (product == productToBuy) {
            await products_List.nth(i).locator('button').last().click();
            break;
        }
    }

    await cart_Btn.click();

    //Page-2
    await added_Cart_Items.first().waitFor();
    expect(await added_Cart_Items.locator('h3').isVisible()).toBeTruthy();

    await checkout_Btn.click();


    //Page 3
    await country_dropDown.pressSequentially('Ind', { delay: 100 });
    await country_dropDown_Option.waitFor();
    const country_dropDown_Options = country_dropDown_Option.locator('button');

    for (let i = 0; i < await country_dropDown_Options.count(); i++) {
        const option = await country_dropDown_Options.nth(i).textContent();
        if (option.trim() == country) {
            await country_dropDown_Options.nth(i).click();
            break;
        }
    }

    await expect(checkout_email_confirmation).toHaveText(email_id);
    await page.locator('.action__submit').click();

    await expect(page.locator('.hero-primary')).toHaveText(' Thankyou for the order. ');
    const orderId = await page.locator('.em-spacer-1 .ng-star-inserted').textContent();
    console.log('ORDER ID:' + orderId);

    await page.locator('button[routerlink*="orders"]').click();

    //Page 4
    const orderIdResults = page.locator('tbody tr');

    await orderIdResults.first().waitFor();

    const orderIdCount = await orderIdResults.count();
    for (let i = 0; i < orderIdCount; i++) {
        const fetchedOrderID = await orderIdResults.nth(i).locator('th').textContent();
        if (orderId.includes(fetchedOrderID)) {
            await orderIdResults.nth(i).locator('button').first().click();
            break;
        }
    }


    //Page 5
    await expect(page.locator('p.tagline')).toHaveText('Thank you for Shopping With Us');
    const orderIdDetails = await page.locator('div.col-text').textContent();
    expect(orderId.includes(orderIdDetails)).toBeTruthy();
    //await page.pause();
});

test('Verify Titles', async () => {
    const page = await webContext.newPage();

    const app_url = 'https://rahulshettyacademy.com/client';
    await page.goto(app_url);
    await page.waitForLoadState('networkidle');
    const products_List = page.locator('div.card-body h5 b');
    const titles = await products_List.allTextContents();
    console.log(titles);
});