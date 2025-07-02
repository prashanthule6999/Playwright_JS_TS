const { test } = require('@playwright/test');
const { customtest } = require('../utilis_js/test-base.js');
const { POManager } = require('../pageobject_js/POManager');
// Convert JSON --> String --> JS Object
const dataSet = JSON.parse(JSON.stringify(require('../utilis_js/ClientAppPO_TestData.json')));

for (const data of dataSet) {
    test(`Client App Playwright Page Object Model Test for ${data.productToBuy}`, async ({ page }) => {

        // Object Creation only once
        const poManager = new POManager(page);

        //Page-1
        const loginPage = poManager.getLoginPage();
        await loginPage.navigateToLoginPage(data.app_url);
        await loginPage.validateLogin(data.email_id, data.password);

        //Page-2
        const dashboardPage = poManager.getDashboardPage();
        await dashboardPage.search_AddProductToCart(data.productToBuy);
        await dashboardPage.navigateToCartPage();

        //Page-3
        const cartPage = poManager.getCartPage();
        await cartPage.validateAddedProduct();
        await cartPage.navigateToUserDetailsPage();

        //Page-4
        const userDetailsPage = poManager.getUserDetailsPage();
        await userDetailsPage.enterUserDetails(data.email_id, data.country);
        await userDetailsPage.navigateToOrderConfirmationPage();

        //Page-5
        const orderConfirmationPage = poManager.getOrderConfirmationPage();
        const orderId = await orderConfirmationPage.validateOrderDetails();
        await orderConfirmationPage.navigateToOrdersPage();

        //Page-6
        const ordersPage = poManager.getOrdersPage();
        await ordersPage.validateOrder(orderId);

        //Page-7
        const orderSummaryPage = poManager.getOrderSummaryPage();
        await orderSummaryPage.validateOrderSummary(orderId);

    });
}


customtest(`Client App Playwright Page Object Model Test & Customized Test Behavior`, async ({ page, testDataForOrder }) => {

    // Object Creation only once
    const poManager = new POManager(page);

    //Page-1
    const loginPage = poManager.getLoginPage();
    await loginPage.navigateToLoginPage(testDataForOrder.app_url);
    await loginPage.validateLogin(testDataForOrder.email_id, testDataForOrder.password);

    //Page-2
    const dashboardPage = poManager.getDashboardPage();
    await dashboardPage.search_AddProductToCart(testDataForOrder.productToBuy);
    await dashboardPage.navigateToCartPage();

    //Page-3
    const cartPage = poManager.getCartPage();
    await cartPage.validateAddedProduct();
    await cartPage.navigateToUserDetailsPage();

    //Page-4
    const userDetailsPage = poManager.getUserDetailsPage();
    await userDetailsPage.enterUserDetails(testDataForOrder.email_id, testDataForOrder.country);
    await userDetailsPage.navigateToOrderConfirmationPage();

    //Page-5
    const orderConfirmationPage = poManager.getOrderConfirmationPage();
    const orderId = await orderConfirmationPage.validateOrderDetails();
    await orderConfirmationPage.navigateToOrdersPage();

    //Page-6
    const ordersPage = poManager.getOrdersPage();
    await ordersPage.validateOrder(orderId);

    //Page-7
    const orderSummaryPage = poManager.getOrderSummaryPage();
    await orderSummaryPage.validateOrderSummary(orderId);

});