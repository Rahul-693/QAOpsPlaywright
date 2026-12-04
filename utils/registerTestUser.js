const { expect } = require('@playwright/test');

async function registerTestUser(page, password) {
    const userId = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const email = `playwright-${userId}@example.com`;
    const phone = `9${String(Math.floor(Math.random() * 1000000000)).padStart(9, '0')}`;

    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.locator('a[routerlink="/auth/register"]').click();
    await page.locator('#firstName').fill('Playwright');
    await page.locator('#lastName').fill('Test');
    await page.locator('#userEmail').fill(email);
    await page.locator('#userMobile').fill(phone);
    await page.getByRole('combobox').selectOption({label: 'Engineer'});
    await page.getByRole('radio', {name: 'Male', exact: true}).check();
    await page.locator('#userPassword').fill(password);
    await page.locator('#confirmPassword').fill(password);
    await page.getByRole('checkbox').check();
    await page.getByRole('button', {name: 'Register'}).click();
    await expect(page.getByRole('heading', {name: 'Account Created Successfully'})).toBeVisible();
    await page.getByRole('button', {name: 'Login'}).click();
    await expect(page.locator('#userEmail')).toBeVisible();

    return email;
}

module.exports = {registerTestUser};
