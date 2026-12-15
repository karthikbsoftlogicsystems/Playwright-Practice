import {test,chromium} from '@playwright/test';

test('@context Test Browser Context',async()=>{
   const browser = await chromium.launch() //opens chrome browser
   const context = await browser.newContext() //creates new session
   context.addCookies([
    {
       name: 'session ID',
       value: '88671767',
       url: 'https://www.saucedemo.com',

    }]);
   const page = await context.newPage() //creates new page
   await page.goto('https://www.saucedemo.com')
   const cookies = await context.cookies();
   console.log(cookies)
   await browser.close()
});