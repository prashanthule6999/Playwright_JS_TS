import { type Page, type Locator } from '@playwright/test';

export class DashboardPage {

    page: Page;
    products_List: Locator;
    cart_Btn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.products_List = this.page.locator('div.card-body');
        this.cart_Btn = this.page.locator('[routerlink*="cart"]');
    }

    async search_AddProductToCart(productToBuy: string) {

        for (let i = 0; i < await this.products_List.count(); i++) {
            const product = await this.products_List.nth(i).locator('h5 b').textContent();
            if (product == productToBuy) {
                await this.products_List.nth(i).locator('button').last().click();
                break;
            }
        }
    }

    async navigateToCartPage() {
        await this.cart_Btn.click();
    }

}

module.exports = { DashboardPage };