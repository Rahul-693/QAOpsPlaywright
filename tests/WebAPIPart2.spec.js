const {test, expect} = require('@playwright/test');
// Api Testing
let webContext;
test.beforeAll( async({browser})=>{

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.locator('//input[@id="userEmail"]').fill("levi.ackerman@example.com");
    await page.locator('//input[@id="userPassword"]').fill('AttackOnTitan@123');
    await page.locator('//input[@id="login"]').click();
    await page.waitForLoadState('networkidle');
    await context.storageState({path: 'state.json'});
    webContext= await browser.newContext({storageState:'state.json'});

})
test('Client login test', async () => {
    const productName = "ZARA COAT 3";
    const email = "levi.ackerman@example.com";
    const page = await webContext.newPage();
    await page.goto('https://rahulshettyacademy.com/client/');
    const products = page.locator(".card-body");
    const product = products.filter({hasText: productName});
    await expect(products.first()).toBeVisible();
    await expect(product).toHaveCount(1);
    await product.getByRole('button', {name: /Add To Cart/i}).click();
    await page.locator('[routerlink*="/cart"]').click();
    await expect(page.getByRole('heading', {name: 'My Cart'})).toBeVisible();
    await expect(page.getByRole('heading', {name: productName})).toBeVisible();
    await page.locator('text=Checkout').click();
    await page.locator('[placeholder*="Country"]').pressSequentially('ind');
    const dropdown = page.locator(".ta-item");
    await dropdown.first().waitFor();
    const optionsCount = await dropdown.count();
    console.log(optionsCount);
    for(let i=0;i<optionsCount;++i){
        let text = await dropdown.nth(i).textContent();
        if(text.trim() === "India"){
            await dropdown.nth(i).click();
            break;
        }
    }
    await expect(page.locator('div label')).toHaveText(email);
    await page.locator('.action__submit').click(); 
    await expect(page.locator('.hero-primary')).toHaveText(" Thankyou for the order. ");
    const orderContent = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    const orderId = orderContent.split(" ")[2];
    console.log(orderId);
    await page.locator('button[routerlink*="myorders"]').click();
    await page.locator("//tbody/tr/th").first().waitFor();
    const orderIdList = await page.locator("//tbody/tr/th");
    const orderCount = await orderIdList.count();
    for(let i=0; i<orderCount;++i ){
        if(await orderIdList.nth(i).textContent() === orderId){
            const row = await page.locator("//tbody/tr").nth(i);
            await row.locator("td button").nth(0).click();
            break;
        }
    }
})