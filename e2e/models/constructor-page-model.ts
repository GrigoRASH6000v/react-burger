import { expect, type Locator, type Page } from '@playwright/test';

export class ConstructorPageModel {
  readonly page: Page;
  readonly buns: Locator;
  readonly filling: Locator;
  readonly bunDropZone: Locator;
  readonly fillingDropZone: Locator;
  readonly orderIdentification: Locator;
  readonly createOrderButton: Locator;
  readonly bunsItems: Locator;
  readonly fillingItems: Locator;

  constructor(page: Page) {
    this.page = page;
    this.buns = page.getByTestId('burger-ingredients-group-bun');
    this.filling = page.getByTestId('burger-ingredients-group-main');
    this.bunDropZone = page.getByTestId('constructor-dropzone-bun-1');
    this.fillingDropZone = page.getByTestId('constructor-dropzone-filling');
    this.orderIdentification = page.getByTestId('order-status-identification');
    this.createOrderButton = page.getByTestId('create-order-button');
    this.bunsItems = this.buns.locator('li');
    this.fillingItems = this.filling.locator('li');
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  async dragBun(): Promise<void> {
    const bun = this.bunsItems.first();
    await bun.dragTo(this.bunDropZone);
  }

  async dragIngredient(): Promise<void> {
    const ingredient = this.fillingItems.first();
    await ingredient.dragTo(this.fillingDropZone);
  }

  async ingredientsIsReady(): Promise<void> {
    await expect(this.filling).toBeVisible();
  }
}
