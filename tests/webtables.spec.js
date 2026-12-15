import { test, expect } from '@playwright/test';

test('Web Tables shows the expected preloaded records', async ({ page }) => {
  await page.goto('https://www.tutorialspoint.com/selenium/practice/webtables.php');

  const rows = page.locator('table tbody tr');
  const expectedRows = [
    ['Cierra', 'Vega', '39', 'cierra@example.com', '10000', 'Insurance'],
    ['Alden', 'Cantrell', '45', 'alden@example.com', '12000', 'Compliance'],
    ['Kierra', 'Gentry', '29', 'kierra@example.com', '2000', 'Legal'],
  ];

  await expect(rows).toHaveCount(expectedRows.length);

  for (const [index, expectedCells] of expectedRows.entries()) {
    const row = rows.nth(index);

    for (const cellText of expectedCells) {
      await expect(row).toContainText(cellText);
    }
  }
});
