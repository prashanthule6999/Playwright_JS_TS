const { LoginPage } = require('./LoginPage.js');
const { DashboardPage } = require('./DashboardPage.js');
const { CartPage } = require('./CartPage.js');
const { UserDetailsPage } = require('./UserDetailsPage.js');
const { OrderConfirmationPage } = require('./OrderConfirmationPage.js');
const { OrdersPage } = require('./OrdersPage.js');
const { OrderSummaryPage } = require('./OrderSummaryPage.js');

class POManager {

    constructor(page) {
        this.page = page;
        this.loginPage = new LoginPage(this.page);
        this.dashboardPage = new DashboardPage(this.page);
        this.cartPage = new CartPage(this.page);
        this.userDetailsPage = new UserDetailsPage(this.page);
        this.orderConfirmationPage = new OrderConfirmationPage(this.page);
        this.ordersPage = new OrdersPage(this.page);
        this.orderSummaryPage = new OrderSummaryPage(this.page);
    }

    getLoginPage() {
        return this.loginPage;
    }

    getDashboardPage() {
        return this.dashboardPage;
    }

    getCartPage() {
        return this.cartPage;
    }

    getUserDetailsPage() {
        return this.userDetailsPage;
    }

    getOrderConfirmationPage() {
        return this.orderConfirmationPage;
    }

    getOrdersPage() {
        return this.ordersPage;
    }

    getOrderSummaryPage() {
        return this.orderSummaryPage;
    }

}

module.exports = { POManager };