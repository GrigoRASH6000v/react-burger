import { test, expect } from '@playwright/test';

test('burger-create-order', async ({ page }) => {
  await page.route('**/auth/user', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        success: true,
        user: {
          email: 'serega@mail.ru',
          name: 'Серёга',
        },
      }),
    });
  });

  await page.goto('/');
  const buns = page.getByTestId('burger-ingredients-group-bun');
  const filling = page.getByTestId('burger-ingredients-group-main');
  const bunDropZone = page.getByTestId('constructor-dropzone-bun-1');
  const fillingDropZone = page.getByTestId('constructor-dropzone-filling');
  const orderIdentification = page.getByTestId('order-status-identification');
  const createOrderButton = page.getByTestId('create-order-button');
  const modal = page.getByTestId('modal');

  await Promise.all([
    expect(buns).toBeVisible(),
    expect(filling).toBeVisible(),
    expect(bunDropZone).toBeVisible(),
    expect(fillingDropZone).toBeVisible(),
    expect(createOrderButton).toBeVisible(),
  ]);

  const bunsItems = buns.locator('li');
  const fillingItems = filling.locator('li');

  const countBuns = await bunsItems.count();
  const countFilling = await fillingItems.count();

  if (countBuns && countFilling) {
    const bun = bunsItems.nth(0);
    await bun.dragTo(bunDropZone);
    const ingredient = fillingItems.nth(0);
    await ingredient.dragTo(fillingDropZone);
    await createOrderButton.click();
    await expect(modal).toBeVisible();
    await expect(orderIdentification).toBeVisible();
  }
});
