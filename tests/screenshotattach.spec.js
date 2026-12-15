import {test,expect} from '@playwright/test';

test('Screenshot attach',async ({page},testInfo)=>{
    await page.goto('https://www.yahoo.com')
   // await page.screenshot({path:"fullscreen.png",fullPage:true})
   // path: "folder\\file.png"
   const src = await page.screenshot({path:"snapshot\\reportimage.png"})
   await testInfo.attach('Yahoo Screen',{
       body: src,
       contentType: 'image/png'
   })
});