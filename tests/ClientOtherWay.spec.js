const {test, expect} = require('@playwright/test');

test('Client login test', async ({page}) => {
    const productName = "ZARA COAT 3";
    const email = "levi.ackerman@example.com";
    const products = page.locator(".card-body");
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login', {
    waitUntil: 'domcontentloaded'
});
    await page.getByPlaceholder("email@example.com").fill(email);
    await page.getByPlaceholder("enter your passsword").fill('AttackOnTitan@123');
    await page.getByRole('button',{name:"Login"}).click();
    // await page.waitForLoadState('networkidle');
    await page.locator('//div[@class="card-body"]/h5/b').first().waitFor();
    // the commented above line is an alternate solution for the wait mechanism if the waitForLoadState('networkidle') 
    // does not work. It waits for the first element to be visible before proceeding. it will not wait for the entire elements
    const titles = await page.locator('//div[@class="card-body"]/h5/b').allTextContents();
    console.log(titles);
    await page.locator(".card-body").filter({hasText:"ZARA COAT 3"}).getByRole('button',{name:"Add to Cart"}).click();
    await page.getByRole('listitem').getByRole('button',{name:"Cart"}).click();
    await page.locator('div li').first().waitFor();
    await expect(page.getByText("ZARA COAT 3")).toBeVisible();

    await page.getByRole('button',{name:"Checkout"}).click();
    await page.getByPlaceholder('Select Country').pressSequentially('ind');
    const dropdown = page.locator(".ta-item");
    await dropdown.first().waitFor();
    await page.getByRole("button",{name:"India"}).nth(1).click();
    await expect(page.locator('div label')).toHaveText(email);
    await page.getByText('PLACE ORDER').click(); 
    await expect(page.getByText(" Thankyou for the order. ")).toBeVisible();
})