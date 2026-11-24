class OrdersHistoryPage{
    constructor(page){
        this.page = page;
        this.orderTable = page.locator("//tbody/tr/th");
        this.rows = page.locator("//tbody/tr");
        this.orderedIdDetails =page.locator(".col-text");
    }

    async searchOrderAndSelect(orderId){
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



