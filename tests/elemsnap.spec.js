import {test} from '@playwright/test';

test('Element Screenshot',async({page})=>{
     await page.goto('https://www.saucedemo.com/')
     console.log('Navigate to site')
    const userfield = page.getByPlaceholder('Username')
    console.log('Finding username element')
    await userfield.screenshot({path:'snapshot\\username.png'})
    console.log('screenshot taken')
});