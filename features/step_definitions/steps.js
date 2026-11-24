const {When, Then, Given} = require('@cucumber/cucumber')
const {POManager} = require('../../pageObjects/POManager');
const {expect} = require('@playwright/test');
const playwright = require('@playwright/test');



Given('a login to Ecommerce application with {string} and {string}',{timeout: 100*1000}, async function (username, password) {
  // Write code here that turns the phrase above into concrete actions
  
  this.loginPage = this.poManager.getLoginPage();
  await this.loginPage.goTo();
  await this.loginPage.valideLogin(username, password);
});

When('Add {string} to Cart', async function (productName) {
  // Write code here that turns the phrase above into concrete actions
  this.dashboardPage = this.poManager.getDashboardPage();
  await this.dashboardPage.searchProductAddCart(productName);
  await this.dashboardPage.navigateToCart();
});

Then('Verify {string} is displayed in the Cart',async function (productName) {
  // Write code here that turns the phrase above into concrete actions
  const cartPage = this.poManager.getCartPage();
  await cartPage.verifyProductIsDisplayed(productName);
  await cartPage.checkoutButton();
});

When('Enter valid details and Place the order',async function () {
  // Write code here that turns the phrase above into concrete actions
  const ordersReviewPage = this.poManager.getOrdersReviewPage();
  await ordersReviewPage.searchCountryAndSelect("ind","India");
  this.orderedId = await ordersReviewPage.submitAndGetOrderId();
  console.log(this.orderedId);
});

Then('Verify order in present in the OrderHistory',async function () {
  // Write code here that turns the phrase above into concrete actions
  await this.dashboardPage.navigateToOrders();
  const ordersHistoryPage = this.poManager.getOrdersHistoryPage();
  await ordersHistoryPage.searchOrderAndSelect(this.orderedId);
  expect(this.orderedId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy()
});


Given('a login to Ecommerce2 application with {string} and {string}',async function (username, password) {
  // Write code here that turns the phrase above into concrete actions
    const userName = this.page.locator('#username');
    const passWord = this.page.locator('#password');
    const signInBtn = this.page.locator('#signInBtn');
    await this.page.goto('https://rahulshettyacademy.com/loginpagePractise/'); 
    await userName.fill(username);
    await passWord.fill(password);
    await signInBtn.click();
});

Then('Verify error message is displayed',async function () {
  // Write code here that turns the phrase above into concrete actions
  console.log(await this.page.locator("[style*='block']").textContent());
    await expect(this.page.locator("[style*='block']")).toContainText('Incorrect');
});


    
    