const {test, expect} = require('@playwright/test');
const {registerTestUser} = require('../utils/registerTestUser');

test('Client login test', async ({page}) => {
    const productName = "ZARA COAT 3";
    const password = 'AttackOnTitan@123';
    const email = await registerTestUser(page, password);
    const products = page.locator(".card-body");
    await page.locator('//input[@id="userEmail"]').fill(email);
    await page.locator('//input[@id="userPassword"]').fill(password);
    await page.locator('//input[@id="login"]').click();
    // await page.waitForLoadState('networkidle');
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
    
    await page.getByRole('button', {name: /ORDERS/}).click();
    const orderRow = page.locator('tbody tr').filter({hasText: orderId});
    await expect(orderRow).toBeVisible();
    await orderRow.locator('td button').first().click();
    await expect(page.locator('.col-text')).toContainText(orderId);
})