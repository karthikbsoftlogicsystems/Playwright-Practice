import {test,expect} from '@playwright/test';

test('Drag and Drop Test',async({page})=>{
    await page.goto('https://vinothqaacademy.com/mouse-event/')
    console.log('Navigate to URL')
    const src = page.locator('#dragItem')
    console.log('Finding dragitem')
    const dest = page.locator('#dropZone')
    console.log('Finding dropzone')
    await src.dragTo(dest)
    console.log('DragnDrop performed')
    await page.pause()
});