import { expect, test } from '@playwright/test';

test('should navigate to the about page', async ({ page }) => {
  await page.goto('/');
  await expect(
    page.getByRole('button', { name: 'フォルダを作成' }),
  ).toBeVisible();
});
