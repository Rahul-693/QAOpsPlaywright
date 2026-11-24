const {test, expect, request} = require('@playwright/test');
const {APIUtils} = require('../utils/APIUtils');
const loginPayload = {userEmail: "levi.ackerman@example.com", userPassword: "AttackOnTitan@123"};
const orderPayload = {orders: [{country: "Cuba", productOrderedId: "6960eae1c941646b7a8b3ed3"}]};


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
    await page.locator('//div[@class="card-body"]/h5/b').first().waitFor();   
    await page.locator('button[routerlink*="myorders"]').click();
    await page.locator("//tbody/tr/th").first().waitFor();
    const orderIdList = await page.locator("//tbody/tr/th");
    const orderCount = await orderIdList.count();
    for(let i=0; i<orderCount;++i ){
        if(await orderIdList.nth(i).textContent() === response.orderId){
            const row = await page.locator("//tbody/tr").nth(i);
            await row.locator("td button").nth(0).click();
            break;
        }
    }
})