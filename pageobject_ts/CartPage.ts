import { expect, type Page, type Locator } from '@playwright/test';

export class CartPage {

    page: Page;
    added_Cart_Items: Locator;
    checkout_Btn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.added_Cart_Items = this.page.locator('.cart .items');
        this.checkout_Btn = this.page.locator('text=Checkout');
    }

    async validateAddedProduct() {
        await this.added_Cart_Items.first().waitFor();
        expect(await this.added_Cart_Items.locator('h3').isVisible()).toBeTruthy();
    }

    async navigateToUserDetailsPage() {
        await this.checkout_Btn.click();
    }
}

module.exports = { CartPage };