import {test,expect} from '@playwright/test';

test('Demosite automation',async({page})=>{
    await page.goto('https://petstore.octoperf.com/catalog')
    console.log('Page Navigated')
    await page.locator('img[src*="sm_fish"]').click()
    console.log('Link clicked')
    await page.locator('a[href*="FI-SW-01"]').click()
    console.log('Product Item Clicked')
    await expect(page).toHaveURL(/FI-SW-01/)
});