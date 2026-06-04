import { Page, Locator } from '@playwright/test';
import { extractNumber } from '../helpers/textParser';

export class CheckoutOverviewPage {
  readonly page: Page;

  readonly cartItems: Locator;
  readonly itemTotalLabel: Locator;
  readonly taxLabel: Locator;
  readonly totalLabel: Locator;
  readonly finishButton: Locator;
  readonly pageTitle: Locator;

  constructor(page: Page) {
    this.page = page;

    this.cartItems = page.locator('[data-test="inventory-item"]');
    this.itemTotalLabel = page.locator('[data-test="subtotal-label"]');
    this.taxLabel = page.locator('[data-test="tax-label"]');
    this.totalLabel = page.locator('[data-test="total-label"]');
    this.finishButton = page.getByRole('button', { name: 'Finish' });
    this.pageTitle = page.locator('[data-test="title"]');
  }

  async getProductData(index = 0) {
    const item = this.cartItems.nth(index);

    return {
      title: await item.locator('.inventory_item_name').innerText(),
      description: await item.locator('.inventory_item_desc').innerText(),
      price: await item.locator('.inventory_item_price').innerText(),
    };
  }

  async getTotals() {
    const itemTotalText = await this.page.locator('.summary_subtotal_label').innerText();
    const taxText = await this.page.locator('.summary_tax_label').innerText();
    const totalText = await this.page.locator('.summary_total_label').innerText();

    return {
      itemTotal: extractNumber(itemTotalText),
      tax: extractNumber(taxText),
      total: extractNumber(totalText),
    };
  }

  async clickFinish() {
    await this.finishButton.click();
  }
}
