import { LoginPage } from './LoginPage.js';
import { DashboardPage } from './DashboardPage.js';
import { CartPage } from './CartPage.js';
import { UserDetailsPage } from './UserDetailsPage.js';
import { OrderConfirmationPage } from './OrderConfirmationPage.js';
import { OrdersPage } from './OrdersPage.js';
import { OrderSummaryPage } from './OrderSummaryPage.js';
import { type Page } from '@playwright/test';

export class POManager {

    page: Page;
    loginPage: LoginPage;
    dashboardPage: DashboardPage;
    cartPage: CartPage;
    userDetailsPage: UserDetailsPage;
    orderConfirmationPage: OrderConfirmationPage;
    ordersPage: OrdersPage;
    orderSummaryPage: OrderSummaryPage;

    constructor(page: Page) {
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