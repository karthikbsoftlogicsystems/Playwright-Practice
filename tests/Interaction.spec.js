import {test,expect} from '@playwright/test';

//Interactions  - fill,click, doubleclick,hover,rightclick,dragndrop

test('Doubleclick action',async({page})=>{
    await page.goto('https://demoqa.com/buttons')
    await page.getByRole('button',{name:'Double Click Me'}).dblclick()
    console.log('Double click performed')
    const msg = page.locator('#doubleClickMessage')
    const msgTxt = await msg.isVisible()
    console.log(msgTxt)
});

test('Right Click Action',async({page})=>{
    await page.goto('https://demoqa.com/buttons')
    await page.getByRole('button',{name:'Right Click Me'}).click({button:'right'})
    console.log('Right click performed')
    const msgTxt = await page.locator('#rightClickMessage').isVisible()
    console.log(msgTxt)
});

test('Mouse Hover Action',async({page})=>{
    await page.goto('https://practice-automation.com/hover/')
    const elem = page.locator('#mouse_over')
    await elem.hover()
    const msg = await elem.textContent()
    console.log(msg)
});

test.only('File Upload Action',async({page})=>{
   const web = 'https://www.tutorialspoint.com/selenium/practice/upload-download.php'
   await page.goto(web)
   await page.locator('#uploadFile')
        .setInputFiles('C:\\Users\\Trainer\\Downloads\\Manual_Short_Answers (2).csv')
   await page.pause()
});

