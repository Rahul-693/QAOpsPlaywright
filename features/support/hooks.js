const playwright = require('@playwright/test');
const {POManager} = require('../../pageObjects/POManager');
const {Before, After, BeforeStep, AfterStep, Status} = require('@cucumber/cucumber')

Before(async function(){
    this.browser = await playwright.chromium.launch({
        headless: false
      });
      const context = await this.browser.newContext();
      this.page = await context.newPage();
      this.poManager = new POManager(this.page);
});

After(async function(){
    console.log("I am the last to execute");
    await this.browser.close();
});

BeforeStep(function() {

});

AfterStep(async function ({result}){
    if(result.status === Status.FAILED){
        await this.page.screenshot({path: 'screenshot1.png'});
    }
});