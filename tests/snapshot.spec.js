import {test,expect} from '@playwright/test';

test('Viewport Screenshot',async ({page})=>{
    await page.goto('https://www.yahoo.com')
   // await page.screenshot({path:"fullscreen.png",fullPage:true})
   // path: "folder\\file.png"
   await page.screenshot({path:"snapshot\\fullscreen.png",fullPage:true})
});

