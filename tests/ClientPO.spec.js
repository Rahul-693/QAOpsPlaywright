const {test, expect} = require('@playwright/test');
const {POManager} = require('../pageObjects/POManager');
const dataset = JSON.parse(JSON.stringify(require("../utils/placeOrderTestData.json")));

//text file to json file conversion
for(const data of dataset){
test(`Client login test for ${data.productName}`, async ({page}) => {
    const poManager = new POManager(page);
    const loginPage = poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.valideLogin(data.username, data.password);
    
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
    expect(orderedId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy()

})

}