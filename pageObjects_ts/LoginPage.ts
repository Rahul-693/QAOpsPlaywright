import {test, expect, Locator, Page} from '@playwright/test';

export class LoginPage{
    page: Page;
    signInButton: Locator;
    userName: Locator;
    password: Locator;
    constructor(page: Page){
        this.page = page;
        this.signInButton = page.locator('//input[@id="login"]');
        this.userName = page.locator('//input[@id="userEmail"]');
        this.password = page.locator('//input[@id="userPassword"]');
    }

    async goTo(){
        await this.page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    }

    async valideLogin(username: string, password: string){
        await this.userName.fill(username);
        await this.password.fill(password);
        await this.signInButton.click();
        await this.page.waitForLoadState('networkidle');
    }
}

module.exports = {LoginPage}





