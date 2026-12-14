// All accounts: the transaction list, scrolled, then searched.
import { expect, test } from '@playwright/test';

import { openDemoBudget } from './actual.ts';

test('all-accounts', async ({ page }) => {
  await openDemoBudget(page);
  const table = page.getByTestId('transaction-table');
  const rows = table.getByTestId('row');
  await test.step('open all accounts', async () => {
    // The sidebar link to /accounts ("All accounts" in the classic sidebar,
    // "Accounts" in the redesigned one, which became the default mid-window).
    await page.locator('a[href="/accounts"]').first().click();
    await expect(page).toHaveURL(/\/accounts$/);
    await expect(rows.nth(10)).toBeVisible({ timeout: 30_000 });
  });
  await test.step('scroll', async () => {
    await table.hover();
    for (let i = 0; i < 6; i++) await page.mouse.wheel(0, 1500);
    await expect(rows.first()).toBeVisible();
  });
  await test.step('search', async () => {
    await page.getByPlaceholder('Search').fill('Kroger');
    await expect(rows.first()).toContainText('Kroger', { timeout: 15_000 });
  });
});
