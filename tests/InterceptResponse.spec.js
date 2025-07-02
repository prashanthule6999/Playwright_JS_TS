const { test, expect, request } = require('@playwright/test');
const { APIutils } = require('../utilis_js/APIutils.js');
const loginPayload = { userEmail: "prashant2025@gmail.com", userPassword: "Prashant@2025" };
const createOrderPayload = { orders: [{ country: "Cuba", productOrderedId: "67a8dde5c0d3e6622a297cc8" }] };
const fakePayload = { data: [], message: "No Orders" };
let response;

test.beforeAll(async () => {
    const apiContext = await request.newContext();
    const apiUtils = new APIutils(apiContext, loginPayload);
    response = await apiUtils.getOrderId(createOrderPayload);
});

test('Intercept Network Response', async ({ page }) => {

    //Injecting login API in web case
    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, response.token);

    await page.goto('https://rahulshettyacademy.com/client/');
    // Intercepting Response - API response -> { playwright fake response } -> browser -> Render on UI
    await page.route('https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*',
        async route => {
            const response = await page.request.fetch(route.request()); // actual response
            const body = JSON.stringify(fakePayload); // fake response
            route.fulfill({      //Intercepting Response
                response,
                body
            });
        });
    await page.locator('button[routerlink*="orders"]').click();
    await page.waitForResponse('https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*');
    const msg = await page.locator('.mt-4').textContent();
    console.log(msg);
    await page.pause();
});