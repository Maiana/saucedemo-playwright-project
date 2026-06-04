import { Page, Locator } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;

  readonly pageTitle: Locator;
  readonly inventoryItems: Locator;
  readonly cartBadge: Locator;
  readonly cartIcon: Locator;

  constructor(page: Page) {
    this.page = page;

    this.pageTitle = page.locator('.title');
    this.inventoryItems = page.locator('.inventory_item');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartIcon = page.locator('.shopping_cart_link');
  }

  async goto() {
    await this.page.goto('/inventory.html');
  }

  async getProductCount() {
    return await this.inventoryItems.count();
  }

  getProduct(index = 0) {
    return this.inventoryItems.nth(index);
  }

  getAddButton(index = 0) {
    return this.getProduct(index).getByRole('button', { name: 'Add to cart' });
  }

  getRemoveButton(index = 0) {
    return this.getProduct(index).getByRole('button', { name: 'Remove' });
  }

  async addProduct(index = 0) {
    const button = this.getAddButton(index);
    await button.click();
  }

  async removeProduct(index = 0) {
    const button = this.getRemoveButton(index);
    await button.click();
  }
  
  async getProductData(index = 0) {
    const product = this.inventoryItems.nth(index);

    return {
      title: await product.locator('.inventory_item_name').innerText(),
      description: await product.locator('.inventory_item_desc').innerText(),
      price: await product.locator('.inventory_item_price').innerText(),
    };
  }

  async openCart() {
    await this.cartIcon.click();
  }
}
