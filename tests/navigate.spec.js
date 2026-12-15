import {test,expect} from '@playwright/test';

test('Test with valid credentials',async ({page})=>{
  const url = "https://www.saucedemo.com/"
   await page.goto(url)
   const userfield = page.getByPlaceholder('Username')
   const passfield = page.getByPlaceholder('Password')
   await passfield.focus()
   const loginButton = page.getByRole('button',{name:'Login'})
   await userfield.fill('standard_user')
   await passfield.fill('secret_sauce')
   await loginButton.click()

});

test('Test select option',async({page})=>{
    const website = "https://www.tutorialspoint.com/selenium/practice/selenium_automation_practice.php";
    await page.goto(website)
    await page.locator('#state').selectOption('NCR')
        
});

////label[text()='Male']

test('Test radio button',async({page})=>{
  const website = "https://www.tutorialspoint.com/selenium/practice/selenium_automation_practice.php";
   await page.goto(website)
   await page.locator("#gender").click()
   await page.pause()
});

test.only('Test checkbox',async({page})=>{
    const web = "https://www.tutorialspoint.com/selenium/practice/check-box.php"
    await page.goto(web)
    const chkbox = page.locator("#c_bs_1")
    await chkbox.check()
    await expect(chkbox).toBeChecked()
   // await expect(chkbox).not.toBeChecked()
});

