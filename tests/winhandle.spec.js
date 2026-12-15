import {test,expect} from '@playwright/test';

test('@winhandle Handling windows',async({page,context})=>{
    const url = 'https://www.tutorialspoint.com/selenium/practice/browser-windows.php';
    await page.goto(url);
    const [npage] = await Promise.all([
        context.waitForEvent('page'),
        page.getByRole('button',{name:'New Window',exact:true}).click()
    ]);
    await npage.waitForLoadState();
    const title = await npage.title();
    console.log(title);
    await expect(npage.getByText('Sample Text')).toBeVisible()
});