import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;

    readonly cartItems: Locator;
    readonly checkoutButton: Locator;
    readonly pageTitle: Locator;

  constructor(page: Page) {
    this.page = page;

    this.cartItems = page.locator('[data-test="cart-list"]');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.pageTitle = page.locator('[data-test="title"]');
  }

  async getCartProductData(index = 0) {
    const product = this.cartItems.nth(index);

    return {
      title: await product.locator('.inventory_item_name').innerText(),
      description: await product.locator('.inventory_item_desc').innerText(),
      price: await product.locator('.inventory_item_price').innerText(),
    };
  }

  async clickCheckout() {
    await this.checkoutButton.click();
  }
}