class LoginPage{
    constructor(page){
        this.page = page;
        this.signInButton = page.locator('//input[@id="login"]');
        this.userName = page.locator('//input[@id="userEmail"]');
        this.password = page.locator('//input[@id="userPassword"]');
    }

    async goTo(){
        await this.page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    }

    async valideLogin(username, password){
        await this.userName.fill(username);
        await this.password.fill(password);
        await this.signInButton.click();
        await this.page.waitForLoadState('networkidle');
    }
}

module.exports = {LoginPage}





