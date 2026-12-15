import {test,expect} from '@playwright/test';

test('dialogTest',async({page})=>{
    let msg= '';
  await page.goto("https://www.tutorialspoint.com/selenium/practice/alerts.php");

  page.once('dialog',async(dialog)=>{
     msg = dialog.message();
     await dialog.accept();
  });
   
   await page.getByRole('button', { name: 'Alert', exact: true }).click();
   console.log(msg);

  page.once('dialog',async(dialog)=>{
     msg = dialog.message();
     await dialog.dismiss();
  });

  await page.getByRole('button', { name: 'Click Me' }).nth(1).click();
  console.log(msg)

   page.once('dialog',async(dialog)=>{
     msg = dialog.message();
     await dialog.accept('David');
  });

  await page.getByRole('button', { name: 'Click Me' }).nth(2).click();
  console.log(msg);
});