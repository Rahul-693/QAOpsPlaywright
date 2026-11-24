const { test, expect } = require('@playwright/test');


test('Client login test', async ({ page }) => {
    const email = "levi.ackerman@example.com";
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.locator('//input[@id="userEmail"]').fill("levi.ackerman@example.com");
    await page.locator('//input[@id="userPassword"]').fill('AttackOnTitan@123');
    await page.locator('//input[@id="login"]').click();
    await page.waitForLoadState('networkidle');
    
    await page.locator('button[routerlink*="myorders"]').click();
    page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        route => route.continue({url: 'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b053f6765465b6'})
    )
    await page.locator("button:has-text('View')").first().click();
    
})