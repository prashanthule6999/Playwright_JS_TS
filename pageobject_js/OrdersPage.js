const { expect } = require('@playwright/test');

class OrdersPage {

    constructor(page) {
        this.page = page;
        this.orderIdResults = this.page.locator('tbody tr');
    }

    async validateOrder(orderId) {
        await this.orderIdResults.first().waitFor();

        const orderIdCount = await this.orderIdResults.count();
        for (let i = 0; i < orderIdCount; i++) {
            const fetchedOrderID = await this.orderIdResults.nth(i).locator('th').textContent();
            if (orderId.includes(fetchedOrderID)) {
                await this.orderIdResults.nth(i).locator('button').first().click();
                break;
            }
        }
    }

}

module.exports = { OrdersPage };