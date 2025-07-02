import { expect, type Page, type Locator } from '@playwright/test';

export class OrderConfirmationPage {

    page: Page;
    orderId: Locator;
    orderBtn: Locator;
    thankYouMsg: Locator;

    constructor(page: Page) {
        this.page = page;
        this.orderId = this.page.locator('.em-spacer-1 .ng-star-inserted');
        this.orderBtn = this.page.locator('button[routerlink*="orders"]');
        this.thankYouMsg = this.page.locator('.hero-primary');
    }

    async validateOrderDetails() {
        await expect(this.thankYouMsg).toHaveText(' Thankyou for the order. ');
        const orderId = await this.orderId.textContent();
        console.log('ORDER ID:' + orderId);
        return orderId;
    }

    async navigateToOrdersPage() {
        await this.orderBtn.click();
    }

}

module.exports = { OrderConfirmationPage };