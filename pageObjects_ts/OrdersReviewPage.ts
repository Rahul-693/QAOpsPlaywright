import {test, expect, Locator, Page} from '@playwright/test';

export class OrderReviewPage{
    page: Page;
    country: Locator;
    dropdown: Locator;
    emailId: Locator;
    submitButton: Locator;
    orderConfirmationText: Locator;
    orderContent: Locator;
    constructor(page: Page){
        this.page = page;
        this.country = page.locator('[placeholder*="Country"]');
        this.dropdown = page.locator(".ta-item");
        this.emailId = page.locator('div label');
        this.submitButton = page.locator('.action__submit');
        this.orderConfirmationText = page.locator('.hero-primary');
        this.orderContent = page.locator(".em-spacer-1 .ng-star-inserted");
    }
    async searchCountryAndSelect(countryCode: string, countryName: string){
        await this.country.pressSequentially(countryCode);
        await this.dropdown.first().waitFor();
        const optionsCount = await this.dropdown.count();
        for(let i=0; i<optionsCount; ++i){
            let text: any;
            text = await this.dropdown.nth(i).textContent();
            if(text.trim() === countryName){
                await this.dropdown.nth(i).click();
                break;
            }
        }
    }

    async verifyEmailId(username: string){
        await expect(this.emailId).toHaveText(username);
    }

    async submitAndGetOrderId(){
        await this.submitButton.click();
        await expect(this.orderConfirmationText).toHaveText(" Thankyou for the order. ");
        await expect(this.orderContent).toHaveCount(1);
        const orderContentText = await this.orderContent.textContent();
        const orderId = orderContentText?.match(/[0-9a-f]{24}/i)?.[0];
        if (!orderId) {
            throw new Error('Order confirmation did not contain a valid order ID.');
        }
        return orderId;
    }
}

module.exports = {OrderReviewPage};