import {test,expect} from '@playwright/test';

test('Test Automatic snapshot',async({page})=>{
    await page.goto('https://www.saucedemo.com/')
    const txtLogo = page.getByText('Swag Labs')
    await expect(txtLogo).not.toBeVisible()
});