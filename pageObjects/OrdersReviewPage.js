const {expect} = require('@playwright/test')

class OrderReviewPage{
    constructor(page){
        this.page = page;
        this.country = page.locator('[placeholder*="Country"]');
        this.dropdown = page.locator(".ta-item");
        this.emailId = page.locator('div label');
        this.submitButton = page.locator('.action__submit');
        this.orderConfirmationText = page.locator('.hero-primary');
        this.orderContent = page.locator(".em-spacer-1 .ng-star-inserted");
    }
    async searchCountryAndSelect(countryCode, countryName){
        await this.country.pressSequentially(countryCode);
        await this.dropdown.first().waitFor();
        const optionsCount = await this.dropdown.count();
        for(let i=0; i<optionsCount; ++i){
            let text = await this.dropdown.nth(i).textContent();
            if(text.trim() === countryName){
                await this.dropdown.nth(i).click();
                break;
            }
        }
    }

    async verifyEmailId(username){
        await expect(this.emailId).toHaveText(username);
    }

    async submitAndGetOrderId(){
        await this.submitButton.click();
        await expect(this.orderConfirmationText).toHaveText(" Thankyou for the order. ");

        const orderContentText = await this.orderContent.textContent();
        const orderId = orderContentText.split(" ")[2];
        return orderId;
    }
}

module.exports = {OrderReviewPage};