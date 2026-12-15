const { Given, When, Then, Before, After,Status,setDefaultTimeout } = require('@cucumber/cucumber'); 
const { chromium } = require('playwright'); 
const assert = require('assert'); 
setDefaultTimeout(30 * 1000); 

let browser;
let context;
let page;

Before(async ()=>{
    browser = await chromium.launch({headless:true})
    context = await browser.newContext()
    page = await context.newPage()
});

After(async function (scenario) { 
if (scenario.result?.status === Status.FAILED) { 
    const screenshot = await page.screenshot(); 
    this.attach(screenshot, 'image/png'); 
}
  await browser.close()
}); 

Given('User should be in login page', async function () {
   await page.goto('https://www.saucedemo.com/')
});

When('The user enters username as {string} and password as {string}', async function (user,pass) {
     await page.locator('#user-name').fill(user)
     await page.locator('#password').fill(pass)
     
});

When('The user clicks the Login button', async function () {
  await page.locator('#login-button').click()
});

Then('User lands in Products page', async function () {
   await page.waitForURL('https://www.saucedemo.com/inventory.html')
   assert.strictEqual(page.url,'https://www.saucedemo.com')
});