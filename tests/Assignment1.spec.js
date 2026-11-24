const {test, expect} = require('@playwright/test')

test('Assignment 1', async ({page}) => {
    await page.goto('https://eventhub.rahulshettyacademy.com/login');
    await page.locator('#email').fill("levi.ackerman@example.com");
    await page.locator('#password').fill("AttackOnTitan@123");
    await page.locator('#login-btn').click();
    const grid = await page.locator('article').filter({hasText:"Dilli Diwali Mela"});
    // const availableSeats = await grid.getByText(' seats available').textContent();
    // console.log(availableSeats);
    await grid.getByRole('link',{name:"Book Now"}).click();
    await page.waitForLoadState('networkidle');
    await page.locator("#customerName").fill("Levi");
    await page.locator("#customer-email").fill("levi.ackerman@example.com");
    await page.locator("#phone").fill('9342671851');
    await page.locator("#confirm-booking").click();
    await expect(page.getByText("Booking Confirmed!")).toBeVisible();
    await page.locator('#nav-home').click();
    await grid.waitFor();
    await page.waitForLoadState('networkidle');
    // const currentAvailableSeats = await page.locator('article').filter({hasText:"Dilli Diwali Mela"}).getByText(' seats available').textContent();
    // console.log(currentAvailableSeats);

    // await page.pause();
})