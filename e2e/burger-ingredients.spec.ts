import { test, expect } from '@playwright/test';

test('burger-ingredients', async ({ page }) => {
  await page.goto('/');
  const modal = page.getByTestId('modal');
  const ingredientsList = page.getByTestId('burger-ingredients');
  await expect(ingredientsList).toBeVisible();
  const ingredients = ingredientsList.locator('li');
  const count = await ingredients.count();

  if (count > 0) {
    await ingredients.nth(0).click();
    await expect(modal).toBeVisible();
  }
});
