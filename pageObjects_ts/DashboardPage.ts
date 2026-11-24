import { Locator, Page } from "@playwright/test";

export class DashboardPage {

    products: Locator;
    page: Page;
    productsName: Locator;
    cart: Locator;
    orders: Locator;

    constructor(page: Page) {
        this.page = page;
        this.products = page.locator(".card-body");
        this.productsName = page.locator('//div[@class="card-body"]/h5/b');
        this.cart = page.locator('[routerlink*="cart"]');
        this.orders = page.locator('[routerlink*="myorders"]');
    }

    async searchProductAddCart(productName: string) {
        const titles = await this.productsName.allTextContents();
        console.log(titles);
        const count = await this.products.count();
        for (let i = 0; i < count; ++i) {
            if (await this.products.nth(i).locator("b").textContent() === productName) {
                await this.products.nth(i).locator("text= Add To Cart").click();
                break;
            }
        }
    }

    async navigateToCart(){
        await this.cart.click();
        await this.page.locator('div li').first().waitFor();
    }

    async navigateToOrders(){
        await this.orders.first().click();
    }
}

module.exports = {DashboardPage}



