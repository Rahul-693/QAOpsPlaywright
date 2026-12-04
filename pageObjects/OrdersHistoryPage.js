class OrdersHistoryPage{
    constructor(page){
        this.page = page;
        this.orderTable = page.locator("//tbody/tr/th");
        this.orderedIdDetails =page.locator(".col-text");
    }

    async searchOrderAndSelect(orderId){
        const orderRow = this.orderTable.getByText(orderId, {exact: true}).locator('xpath=..');
        await orderRow.locator('td button').first().click();
    }

    async getOrderId(){
        return await this.orderedIdDetails.textContent();
    }
}

module.exports = {OrdersHistoryPage};



