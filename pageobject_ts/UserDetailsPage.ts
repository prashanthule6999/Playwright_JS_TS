import { expect, type Page, type Locator } from '@playwright/test';

export class UserDetailsPage {

    page: Page;
    checkout_email_confirmation: Locator;
    country_dropDown: Locator;
    country_dropDown_Option: Locator;
    place_order_btn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.checkout_email_confirmation = this.page.locator('.user__name label');
        this.country_dropDown = this.page.locator('[placeholder*="Country"]');
        this.country_dropDown_Option = this.page.locator('section.ta-results');
        this.place_order_btn = this.page.locator('.action__submit');
    }

    async enterUserDetails(email_id: string, country: string) {
        await this.country_dropDown.pressSequentially(country.substring(0, 3), { delay: 100 });
        await this.country_dropDown_Option.waitFor();
        const country_dropDown_Options = this.country_dropDown_Option.locator('button');

        for (let i = 0; i < await country_dropDown_Options.count(); i++) {
            let option: any;
            option = await country_dropDown_Options.nth(i).textContent();
            if (option.trim() == country) {
                await country_dropDown_Options.nth(i).click();
                break;
            }
        }

        await expect(this.checkout_email_confirmation).toHaveText(email_id);

    }

    async navigateToOrderConfirmationPage() {
        await this.place_order_btn.click();
    }

}

module.exports = { UserDetailsPage };