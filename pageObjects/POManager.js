const {LoginPage} = require('./LoginPage');
const {DashboardPage} = require('./DashboardPage');
const {OrdersHistoryPage} = require('./OrdersHistoryPage');
const {OrderReviewPage} = require('./OrdersReviewPage');
const {CartPage} = require('./CartPage');

class POManager{
    constructor(page){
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