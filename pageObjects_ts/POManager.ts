import {LoginPage} from './LoginPage';
import {DashboardPage} from './DashboardPage';
import {OrdersHistoryPage} from './OrdersHistoryPage';
import {OrderReviewPage} from './OrdersReviewPage';
import {CartPage} from './CartPage';
import {Page} from '@playwright/test';

export class POManager{

    loginPage: LoginPage;
    dashboardPage: DashboardPage;
    ordersHistoryPage: OrdersHistoryPage;
    ordersReviewPage: OrderReviewPage;
    cartPage: CartPage;
    page: Page;

    constructor(page:Page){
        this.page = page;
        this.loginPage = new LoginPage(this.page);
        this.dashboardPage = new DashboardPage(this.page);
        this.ordersHistoryPage = new OrdersHistoryPage(this.page);
        this.ordersReviewPage = new OrderReviewPage(this.page);
        this.cartPage = new CartPage(this.page);
    }
    getLoginPage(){
        return this.loginPage;
    }
    getDashboardPage(){
        return this.dashboardPage;
    }
    getOrdersHistoryPage(){
        return this.ordersHistoryPage;
    }
    getOrdersReviewPage(){
        return this.ordersReviewPage;
    }
    getCartPage(){
        return this.cartPage;
    }
}

module.exports = {POManager};