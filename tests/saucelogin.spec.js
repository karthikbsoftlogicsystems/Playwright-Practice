const { test, expect } = require('@playwright/test'); 
const { LoginPage } = require('../pages/LoginPage'); 
 
test.describe('@login SauceDemo Login', () => { 
  let loginPage; 
 
  test.beforeEach(async ({ page }) => { 
    loginPage = new LoginPage(page); 
    await loginPage.goto(); 
  }); 
 
  test('successful login with standard_user', async ({ page }) => { 
    await loginPage.login('standard_user', 'secret_sauce'); 
    await expect(page).toHaveURL(/inventory.html/); 
  }); 
 
  test('locked out user displays error message', async () => { 
    await loginPage.login('locked_out_user', 'secret_sauce'); 
    await expect(loginPage.errorMessage).toBeVisible(); 
    
  }); 
}); 