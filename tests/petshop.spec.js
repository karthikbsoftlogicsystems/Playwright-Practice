import { test, expect } from '@playwright/test';

test('Petshop Demo', async ({ page }) => {
  await page.goto('https://petstore.octoperf.com/catalog');
  await expect(page.getByRole('link', { name: 'Sign In' })).toBeVisible();
  await page.getByRole('link').nth(4).click();
  await expect(page.getByRole('row', { name: 'FI-SW-01 Angelfish' })).toBeVisible();
  await page.getByRole('link', { name: 'FI-SW-01' }).click();
  await expect(page.getByRole('row', { name: 'EST-1 FI-SW-01 Large' })).toBeVisible();
  await page.getByRole('link', { name: 'Add to Cart' }).first().click();
  await expect(page.getByRole('row', { name: 'EST-1 FI-SW-01 Large' })).toBeVisible();
  await page.getByRole('link', { name: 'Proceed to Checkout' }).click();
});