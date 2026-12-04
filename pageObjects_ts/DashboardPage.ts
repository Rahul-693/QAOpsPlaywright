import { expect, Locator, Page } from "@playwright/test";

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
        await expect(this.products.first()).toBeVisible();
        const product = this.products.filter({ hasText: productName });
        await expect(product).toHaveCount(1);
        await product.getByRole("button", { name: /Add To Cart/i }).click();
    }

    async navigateToCart(){
        await this.cart.click();
        await expect(this.page.getByRole('heading', {name: 'My Cart'})).toBeVisible();
    }

    async navigateToOrders(){
        await this.page.getByRole('button', {name: /ORDERS/}).click();
        await expect(this.page.getByRole('heading', {name: 'Your Orders'})).toBeVisible();
    }
}

module.exports = {DashboardPage}



