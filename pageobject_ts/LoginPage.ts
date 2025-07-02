import { type Page, type Locator } from '@playwright/test';

export class LoginPage {

    page: Page;
    email_field: Locator;
    password_field: Locator;
    login_Btn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.email_field = this.page.locator('#userEmail');
        this.password_field = this.page.locator('#userPassword');
        this.login_Btn = this.page.locator('#login');
    }

    async navigateToLoginPage(app_url: string) {
        await this.page.goto(app_url);
    }

    async validateLogin(email_id: string, password: string) {
        await this.email_field.fill(email_id);
        await this.password_field.fill(password);
        await this.login_Btn.click();

        await this.page.waitForLoadState('networkidle');
    }

}

module.exports = { LoginPage };