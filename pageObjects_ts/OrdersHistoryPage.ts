import {test, expect, Locator, Page} from '@playwright/test';

export class OrdersHistoryPage{

    page: Page;
    orderTable: Locator;
    rows: Locator;
    orderedIdDetails: Locator;
    constructor(page: Page){
        this.page = page;
        this.orderTable = page.locator("//tbody/tr/th");
        this.rows = page.locator("//tbody/tr");
        this.orderedIdDetails =page.locator(".col-text");
    }

    async searchOrderAndSelect(orderId: any){
        await this.orderTable.first().waitFor();
        for(let i=0; i<await this.orderTable.count(); ++i){
            if(await this.orderTable.nth(i).textContent() === orderId){
                const row = await this.rows.nth(i);
                await row.locator('td button').nth(0).click();
                break;  
            }
        }
    }
    async getOrderId(){
        return await this.orderedIdDetails.textContent();
    }
}

module.exports = {OrdersHistoryPage};



