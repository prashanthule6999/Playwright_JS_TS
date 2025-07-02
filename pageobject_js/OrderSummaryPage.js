const { expect } = require('@playwright/test');

class OrderSummaryPage {

    constructor(page) {
        this.page = page;
        this.thankYouMsg = this.page.locator('p.tagline');
        this.orderId = this.page.locator('div.col-text');
    }

    async validateOrderSummary(orderId) {
        await expect(this.thankYouMsg).toHaveText('Thank you for Shopping With Us');
        const orderIdDetails = await this.orderId.textContent();
        expect(orderId.includes(orderIdDetails)).toBeTruthy();
        //await page.pause();
    }
}

module.exports = { OrderSummaryPage };