const {test, expect} = require('@playwright/test');

test('First Playwright Test', async ({browser}) => {
    const context = await browser.newContext();
    const newpage = await context.newPage();
    await newpage.goto('https://playwright.dev/');
    console.log(await newpage.title());
});

test('Page Playwright Test', async ({page}) => {
    await page.goto('https://example.com');
    console.log(await page.title());
    await expect(page).toHaveTitle('Example Domain');
});

test('Rahul Shetty login page', async ({page}) => {
    const username = page.locator('#username');
    const password = page.locator('#password');
    const signInBtn = page.locator('#signInBtn');
    const cardTitles = page.locator('.card-body a');
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    await username.fill('rahulshettyacademy');
    await password.fill('Keys');
    await signInBtn.click();
    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText('Incorrect');

    await username.fill('');
    await username.fill('rahulshettyacademy');
    await password.fill('');
    await password.fill('Learning@830$3mK2');
    await signInBtn.click();
    console.log(await cardTitles.nth(1).textContent());
    const allTitles = await cardTitles.allTextContents();
    console.log(allTitles);
});

test('Practise page test', async ({page}) => {
    const email = `levi.ackerman.${Date.now()}@example.com`;
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator('//a[@routerlink="/auth/register"]').click();
    await page.locator('//input[@id="firstName"]').fill('Levi');
    await page.locator('//input[@id="lastName"]').fill('Ackerman');
    await page.locator('//input[@id="userEmail"]').fill(email);
    await page.locator('//input[@id="userMobile"]').fill('1234567890');
    await page.getByRole('combobox').selectOption({label: 'Engineer'});
    await page.getByRole('radio', {name: 'Male', exact: true}).check();
    await page.locator('//input[@id="userPassword"]').fill('AttackOnTitan@123');
    await page.locator('//input[@id="confirmPassword"]').fill('AttackOnTitan@123');
    await page.locator('//input[@type="checkbox"]').check();
    await page.getByRole('button', {name: 'Register'}).click();

    await page.getByText('Login here').click();
    await page.locator('//input[@id="userEmail"]').fill(email);
    await page.locator('//input[@id="userPassword"]').fill('AttackOnTitan@123');
    await page.locator('//input[@id="login"]').click();

})

test('UI Controls', async ({page}) => {
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    await page.locator('//span[@class="checkmark"]').nth(1).click();
    await page.getByRole('button', {name: 'Okay'}).click();
    await expect(page.locator('#myModal')).toBeHidden();
    const dropdown = page.locator('//select[@class="form-control"]');
    await dropdown.selectOption('Teacher');
    const checkbox = page.locator('#terms');
    await checkbox.check();
    await expect(checkbox).toBeChecked();
    console.log(await checkbox.isChecked());
    await checkbox.uncheck();
    expect(await checkbox.isChecked()).toBeFalsy();
})

test('Child Window Handling', async ({browser})=> {
    const context = await browser.newContext();
    const page = await context.newPage();
    const userName = page.locator('#username');
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink = page.locator("[href*='documents-request']");
    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        documentLink.click()
    ])

    const text = await newPage.locator('//p/strong/a').textContent();
    const arrayText = text.split('@')[1];
    console.log(arrayText);
    await userName.fill(arrayText);

})