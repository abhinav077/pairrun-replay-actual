// The budget page: move a month forward, then two back.
import { expect, test } from '@playwright/test';

import { openDemoBudget } from './actual.ts';

test('budget-months', async ({ page }) => {
  await openDemoBudget(page);
  const month = page.getByTestId('selected-budget-month').first();
  const move = async (title: string) => {
    const before = await month.getAttribute('data-month');
    await page.getByTitle(title).click();
    await expect(month).not.toHaveAttribute('data-month', before ?? '');
    await expect(page.getByTestId('budget-table')).toBeVisible();
  };
  await test.step('next month', async () => {
    await move('Next month');
  });
  await test.step('previous months', async () => {
    await move('Previous month');
    await move('Previous month');
  });
});
