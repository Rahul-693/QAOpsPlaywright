import {test, expect, Locator, Page} from '@playwright/test';

export class OrdersHistoryPage{

    page: Page;
    orderTable: Locator;
    orderedIdDetails: Locator;
    constructor(page: Page){
        this.page = page;
        this.orderTable = page.locator("//tbody/tr/th");
        this.orderedIdDetails =page.locator(".col-text");
    }

    async searchOrderAndSelect(orderId: string){
        const orderRow = this.orderTable.getByText(orderId, {exact: true}).locator('xpath=..');
        await orderRow.locator('td button').first().click();
    }
    async getOrderId(): Promise<string>{
        const orderId = await this.orderedIdDetails.textContent();
        if (orderId === null) {
            throw new Error('Order details did not contain an order ID.');
        }
        return orderId;
    }
}

module.exports = {OrdersHistoryPage};



