const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pageObjects/LoginPage');
const validCredentials = require('../utils/placeOrderTestData.json')[0];

test.describe('Client login', () => {
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goTo();
    });

    test('logs in with valid credentials', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.userName.fill(validCredentials.username);
        await loginPage.password.fill(validCredentials.password);
        await loginPage.signInButton.click();

        await expect(page.locator('.card-body').first()).toBeVisible();
    });

    for (const credentials of [
        { scenario: 'an unknown email', username: 'unknown@example.com', password: validCredentials.password },
        { scenario: 'an incorrect password', username: validCredentials.username, password: 'incorrect-password' },
    ]) {
        test(`rejects login with ${credentials.scenario}`, async ({ page }) => {
            const loginPage = new LoginPage(page);

            await loginPage.userName.fill(credentials.username);
            await loginPage.password.fill(credentials.password);
            await loginPage.signInButton.click();

            await expect(page).toHaveURL(/#\/auth\/login$/);
            await expect(loginPage.userName).toBeVisible();
        });
    }
});
