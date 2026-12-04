const {test, expect} = require('@playwright/test');

//final commit
class CartPage{
    constructor(page){
        this.page = page;
        this.cartProducts = page.locator('div li').first();
        this.orders = page.locator('button[routerlink*="myorders"]');
        this.checkout = page.locator('text=Checkout');
    }
    async verifyProductIsDisplayed(productName){
        await this.page.waitForLoadState('networkidle');
        await expect(this.getProductLocator(productName)).toBeVisible({timeout: 10000});
    }

    async checkoutButton(){
        await this.checkout.click();
    }

    getProductLocator(productName){
        return this.page.locator("h3:has-text('"+productName+"')");
    }
}

module.exports = {CartPage};