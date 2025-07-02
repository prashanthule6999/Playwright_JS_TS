const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('allure-playwright');

Given('user logged in with {string} and {string}', { timeout: 20 * 1000 }, async function (email_id, password) {
    //Page-1
    const loginPage = this.poManager.getLoginPage();
    await loginPage.navigateToLoginPage("https://rahulshettyacademy.com/client");
    await loginPage.validateLogin(email_id, password);
});

Given('user search {string} and add product to the cart', async function (productToBuy) {
    //Page-2
    this.dashboardPage = this.poManager.getDashboardPage();
    await this.dashboardPage.search_AddProductToCart(productToBuy);
});

Given('user navigates to the cart page', async function () {
    await this.dashboardPage.navigateToCartPage();
});

Given('user validate added product', async function () {
    this.cartPage = this.poManager.getCartPage();
    await this.cartPage.validateAddedProduct();
});

Given('user navigates to user details page', async function () {
    await this.cartPage.navigateToUserDetailsPage();
});

Given('user fills user details {string} and {string}', async function (email_id, country) {
    this.userDetailsPage = this.poManager.getUserDetailsPage();
    await this.userDetailsPage.enterUserDetails(email_id, country);
});

Given('user navigates to order confirmation page', async function () {
    await this.userDetailsPage.navigateToOrderConfirmationPage();
});

Given('user validate order details', async function () {
    this.orderConfirmationPage = this.poManager.getOrderConfirmationPage();
    this.orderId = await this.orderConfirmationPage.validateOrderDetails();
});

Given('user navigates to order page', async function () {
    await this.orderConfirmationPage.navigateToOrdersPage();
});

Given('user validate order', async function () {
    const ordersPage = this.poManager.getOrdersPage();
    await ordersPage.validateOrder(this.orderId);
});

Given('user validate order summary', async function () {
    const orderSummaryPage = this.poManager.getOrderSummaryPage();
    await orderSummaryPage.validateOrderSummary(this.orderId);
});

Given('user logged in with {string} and {string} for error validation', async function (username, password) {
    await this.page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    await this.page.locator('#username').fill(username);
    await this.page.locator('#password').fill(password);
    await this.page.locator('#signInBtn').click();
});

Given('error is msg is displayed', async function () {
    await expect(this.page.locator('[style*="block"]')).toContainText('Incorrect');
});