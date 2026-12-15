import {test} from '@playwright/test';

test('@frame Handle frame test',async({page})=>{
    await page.goto('https://vinothqaacademy.com/iframe/')
    //locator -> used to locate element inside a page
    //framelocator -> used to locate frame inside page
    const frame = page.frameLocator('iframe[name="registeruser"]')
    await frame.getByLabel('First Name  ').fill('Rajiv')
    console.log(frame.name)
});