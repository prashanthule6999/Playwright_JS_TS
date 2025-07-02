import { expect, type Page, type Locator } from '@playwright/test';

export class OrderSummaryPage {

    page: Page;
    thankYouMsg: Locator;
    orderId: Locator;

    constructor(page: Page) {
        this.page = page;
        this.thankYouMsg = this.page.locator('p.tagline');
        this.orderId = this.page.locator('div.col-text');
    }

    async validateOrderSummary(orderId: any) {
        await expect(this.thankYouMsg).toHaveText('Thank you for Shopping With Us');
        const orderIdDetails = await this.orderId.textContent();
        expect(orderId.includes(orderIdDetails)).toBeTruthy();
        //await page.pause();
    }
}

module.exports = { OrderSummaryPage };