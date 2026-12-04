const base = require('@playwright/test');
const {APIUtils} = require('./APIUtils');
const {request} = require('@playwright/test');

const loginPayload = {userEmail: "levi.ackerman@example.com", userPassword: "AttackOnTitan@123"};
const orderPayload = {orders: [{country: "Cuba", productOrderedId: "6960eae1c941646b7a8b3ed3"}]};

exports.customTest = base.test.extend({
    authenticatedPage: async ({browser}, use) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.locator('//input[@id="userEmail"]').fill("levi.ackerman@example.com");
    await page.locator('//input[@id="userPassword"]').fill('AttackOnTitan@123');
    await page.locator('//input[@id="login"]').click();
    await page.waitForLoadState('networkidle');

    try {
        await use(page);
    } finally {
        await context.close();
    }
    },

    createOrder: async({}, use) => {
        const apiContext = await request.newContext();
        const apiUtils = new APIUtils(apiContext, loginPayload);
        const response = await apiUtils.createOrder(orderPayload);
        await use(response);
    
    },

    testDataForOrder: {
        productName: 'ADIDAS ORIGINAL'
    }
})