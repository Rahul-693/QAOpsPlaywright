import {test, expect} from '@playwright/test';

import {POManager} from '../pageObjects_ts/POManager';
const {registerTestUser} = require('../utils/registerTestUser');
const dataset = JSON.parse(JSON.stringify(require("../utils/placeOrderTestData.json")));


for(const data of dataset){
test(`Client login test for ${data.productName}`, async ({page}) => {
    const poManager = new POManager(page);
    const loginPage = poManager.getLoginPage();
    const email = await registerTestUser(page, data.password);
    await loginPage.valideLogin(email, data.password);
    
    const dashboardPage = poManager.getDashboardPage();
    await dashboardPage.searchProductAddCart(data.productName);
    await dashboardPage.navigateToCart();

    const cartPage = poManager.getCartPage();
    await cartPage.verifyProductIsDisplayed(data.productName);
    await cartPage.checkoutButton();

    const ordersReviewPage = poManager.getOrdersReviewPage();
    await ordersReviewPage.searchCountryAndSelect("ind","India");
    const orderedId = await ordersReviewPage.submitAndGetOrderId();
    console.log(orderedId);
    await dashboardPage.navigateToOrders();

    const ordersHistoryPage = poManager.getOrdersHistoryPage();
    await ordersHistoryPage.searchOrderAndSelect(orderedId);
    expect(orderedId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();

})

}