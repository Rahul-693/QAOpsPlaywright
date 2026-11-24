const {test, expect, request} = require('@playwright/test');
const {APIUtils} = require('../utils/APIUtils');
const loginPayload = {userEmail: "levi.ackerman@example.com", userPassword: "AttackOnTitan@123"};
const orderPayload = {orders: [{country: "Cuba", productOrderedId: "6960eae1c941646b7a8b3ed3"}]};
const fakePayLoadOrders = {data: [], message: "No Orders"};


let response;

test.beforeAll( async()=> {
    const apiContext = await request.newContext();
    const apiUtils = new APIUtils(apiContext, loginPayload);
    response = await apiUtils.createOrder(orderPayload);

})
test('@API Place the order', async ({page}) => {
    await page.addInitScript(value => {
        window.localStorage.setItem('token',value);
    }, response.token);
    
    await page.goto('https://rahulshettyacademy.com/client/', {
    waitUntil: 'domcontentloaded'
});
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route => {
            const response = await page.request.fetch(route.request());
            let body = JSON.stringify(fakePayLoadOrders);
            route.fulfill({
                response,
                body
            });
        }
    );
    await page.locator('//div[@class="card-body"]/h5/b').first().waitFor();   
    await page.locator('button[routerlink*="myorders"]').click();
    await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
    console.log(await page.locator(".mt-4").textContent());
})