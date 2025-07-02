const { test, expect, request } = require('@playwright/test');
const { APIutils } = require('../utilis_js/APIutils.js');
const loginPayload = { userEmail: "prashant2025@gmail.com", userPassword: "Prashant@2025" };
const createOrderPayload = { orders: [{ country: "Cuba", productOrderedId: "67a8dde5c0d3e6622a297cc8" }] };
let response;

test.beforeAll(async () => {
    const apiContext = await request.newContext();
    const apiUtils = new APIutils(apiContext, loginPayload);
    response = await apiUtils.getOrderId(createOrderPayload);
});

test('Intercept Network Request - Security Testing', async ({ page }) => {

    //Injecting login API in web case
    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, response.token);

    await page.goto('https://rahulshettyacademy.com/client/');
    await page.locator('button[routerlink*="orders"]').click();

    await page.route('https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*',
        route => route.continue({ url: 'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=684803b681a20695306d598d' })
    );
    
    //Page 4
    const orderIdResults = page.locator('tbody tr');

    await orderIdResults.first().waitFor();

    const orderIdCount = await orderIdResults.count();
    for (let i = 0; i < orderIdCount; i++) {
        const fetchedOrderID = await orderIdResults.nth(i).locator('th').textContent();
        if (response.orderId.includes(fetchedOrderID)) {
            await orderIdResults.nth(i).locator('button').first().click();
            break;
        }
    }
    await expect(page.locator('.blink_me')).toHaveText('You are not authorize to view this order');
    //await page.pause();
});