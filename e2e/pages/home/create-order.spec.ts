import { test, expect } from '@playwright/test';

import { ConstructorPageModel } from '../../models/constructor-page-model';
import { ModalModel } from '../../models/modal-model';

test('create-order', async ({ page }) => {
  await page.routeFromHAR('./e2e/hars/user.har', {
    url: '**/user',
    update: false,
  });
  await page.routeFromHAR('./e2e/hars/orders.har', {
    url: '**/orders',
    update: false,
  });

  const constructorPage = new ConstructorPageModel(page);
  const modal = new ModalModel(page);
  const orderIdentification = page.getByTestId('order-status-identification');
  const createOrderButton = page.getByTestId('create-order-button');
  const orderNumber = '5956';

  await constructorPage.goto();

  await constructorPage.ingredientsIsReady();
  await constructorPage.dragBun();
  await constructorPage.dragIngredient();
  const bunInDropZone = constructorPage.bunDropZone.locator(
    'div .constructor-element__text'
  );

  const ingredientInDropZone = constructorPage.fillingDropZone.locator(
    'div .constructor-element__text'
  );

  await expect(bunInDropZone).toBeVisible();
  await expect(ingredientInDropZone).toBeVisible();

  await createOrderButton.click();

  await expect(modal.el).toBeVisible();
  await expect(orderIdentification).toBeVisible();

  await expect(orderIdentification).toHaveText(orderNumber);

  await modal.close();
  await expect(modal.el).not.toBeVisible();
});
