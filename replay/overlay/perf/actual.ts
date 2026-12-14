// Shared start of every flow. Actual keeps its budgets in the browser
// (IndexedDB/OPFS), which pairrun doesn't carry from one run to the next, so
// each run starts on the welcome screen and makes Actual's demo budget, as
// Actual's own e2e tests do. The demo data is the same on every run: the
// replay patch (replay/patches) runs the app in its Playwright mode, with a
// fixed "today" (2017-01-01) and a fixed random sequence for the demo.
import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

export async function openDemoBudget(page: Page): Promise<void> {
  const demo = page.getByRole('button', { name: 'Try the demo', exact: true });
  await test.step('open app', async () => {
    await page.goto('/');
    await expect(demo).toBeVisible({ timeout: 30_000 });
  });
  await test.step('create demo budget', async () => {
    await demo.click();
    await expect(page.getByTestId('budget-table')).toBeVisible({ timeout: 60_000 });
    // Playwright mode is on: the budget opens on January 2017.
    await expect(page.getByTestId('selected-budget-month').first()).toHaveAttribute(
      'data-month',
      /^201[67]-/,
    );
  });
}
