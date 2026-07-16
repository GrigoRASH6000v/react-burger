import { test, expect } from '@playwright/test';

import { ConstructorPageModel } from '../../models/constructor-page-model';
import { ModalModel } from '../../models/modal-model';

test('show-modal-ingredient-detail', async ({ page }) => {
  const constructorPage = new ConstructorPageModel(page);
  const modal = new ModalModel(page);
  await constructorPage.goto();

  const modalIngredientImg = page.getByTestId('ingredient-detail-image');
  const modalIngredientName = page.getByTestId('ingredient-detail-name');
  await constructorPage.ingredientsIsReady();
  const count = await constructorPage.bunsItems.count();

  if (count > 0) {
    await constructorPage.bunsItems.nth(1).click();
    await expect(modal.el).toBeVisible();
    await expect(modalIngredientImg).toBeVisible();
    await expect(modalIngredientName).toBeVisible();
    await modal.close();
    await expect(modal.el).not.toBeVisible();
  }
});
