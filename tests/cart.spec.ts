import { test, expect } from '../src/fixtures/pages.fixtures'
import { loginAsStandardUser } from '../src/helpers/auth'

test.describe('Cart Operations', () => {
  test.beforeEach(async ({loginPage, productsPage, page}) => {
    await loginAsStandardUser(loginPage, productsPage, page);
  });

  test.describe('@Critical Add to Cart', () => {

    test('should add product and update UI state', async ({
      productsPage,
    }) => {

      await expect(productsPage.getAddButton(0)).toBeVisible();

      await productsPage.addProduct();

      await expect(productsPage.getAddButton(0)).toBeHidden();
      await expect(productsPage.getRemoveButton(0)).toBeVisible();
      await expect(productsPage.cartBadge).toHaveText('1');
    });
  });

  test.describe('@Critical Remove from Cart', () => {
    test('should remove product and update UI state', async ({
      productsPage,
    }) => {

      await productsPage.addProduct(0);
      await productsPage.removeProduct(0);

      await expect(productsPage.cartBadge).toBeHidden();
      await expect(productsPage.getAddButton(0)).toBeVisible();
      await expect(productsPage.getRemoveButton(0)).toBeHidden();
    });
  });    
});