import {test,expect} from '@playwright/test';

test('@alert Simple Alert Handle',async({page})=>{
    await page.goto('https://demoqa.com/alerts');

    page.once('dialog',async(dialog)=>{
        console.log('Alert message'+dialog.message());
        console.log('Alert Type:'+dialog.type()); //alert
        await dialog.accept();
    });
    
    await page.locator('#alertButton').click()
});

test('@confirm Confirm alert handle',async({page})=>{
       await page.goto('https://demoqa.com/alerts');

       page.once('dialog',async(dialog)=>{
        console.log('Alert message'+dialog.message());
        console.log('Alert Type:'+dialog.type()); //confirm
        await dialog.dismiss();
        await expect(page.getByText('Cancel')).toBeVisible()
       });

      await page.locator('#confirmButton').click()
});

test('@prompt Handle Prompt Alert',async({page})=>{
     await page.goto('https://demoqa.com/alerts');

     page.once('dialog',async(dialog)=>{
        console.log('Alert message: '+dialog.message());
        console.log('Alert Type:'+dialog.type()); //prompt
        await dialog.accept('Hello');
        await expect(page.getByText('Hello')).toBeVisible();
     });

     await page.locator('#promtButton').click();

});