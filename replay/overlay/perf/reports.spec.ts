// The reports dashboard, then the net worth report.
import { expect, test } from '@playwright/test';

import { openDemoBudget } from './actual.ts';

test('reports', async ({ page }) => {
  await openDemoBudget(page);
  const reports = page.getByTestId('reports-page');
  const netWorth = reports.getByRole('button', { name: /^Net/ }).first();
  await test.step('open reports', async () => {
    await page.getByRole('link', { name: 'Reports' }).first().click();
    await expect(netWorth).toBeVisible({ timeout: 30_000 });
  });
  await test.step('open net worth', async () => {
    await netWorth.click();
    await expect(page).toHaveURL(/\/reports\/net-worth/);
    await expect(page.locator('.recharts-surface').first()).toBeVisible({ timeout: 30_000 });
  });
});
