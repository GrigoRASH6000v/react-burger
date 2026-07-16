import type { Locator, Page } from '@playwright/test';

export class ModalModel {
  readonly page: Page;
  readonly el: Locator;
  readonly closeButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.el = page.getByTestId('modal');
    this.closeButton = this.el.getByTestId('close-modal-button');
  }

  async close(): Promise<void> {
    await this.closeButton.click();
  }
}
