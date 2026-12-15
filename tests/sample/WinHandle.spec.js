import { test, expect } from '@playwright/test';

test('@window Window Handle',async ({page}) => {
  await page.goto('https://www.tutorialspoint.com/selenium/practice/browser-windows.php');
  await expect(page.getByRole('heading', { name: 'Widgets' })).toBeVisible();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('button', { name: 'New Tab' }).click();
  const page1 = await page1Promise;
  await expect(page1.getByRole('main')).toContainText('Sample New Tab');
});