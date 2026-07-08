import { users } from '../src/data/users';
import { test, expect } from '../src/fixtures/pages.fixtures'
import { EXPECTED_TEXT } from '../src/data/constants';

test.describe('Login Tests', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test.describe('Standard User Login', () => {
    test('@Critical should successfully login with standard_user and display products', async ({
      page,
      loginPage,
      productsPage,
    }) => {
      const { username, password } = users.standard;

      await loginPage.login(username, password);

      await expect(page).toHaveURL(/.*inventory.html/)
      await expect(productsPage.pageTitle)
        .toContainText(EXPECTED_TEXT.INVENTORY_TITLE);

      const productCount = await productsPage.getProductCount();
      expect(productCount).toBeGreaterThan(0);
    });
  });

  test.describe('@Critical Locked Out User Login', () => {
    test('should show error message for locked_out_user', async ({ loginPage }) => {
      const { username, password } = users.locked;

      await loginPage.login(username, password);

      await expect(loginPage.errorMessage).toBeVisible();
      await expect(loginPage.errorMessage)
        .toContainText(EXPECTED_TEXT.LOCKED_OUT_ERROR);
    });

    test('@Critical should prevent locked_out_user from accessing inventory', async ({ loginPage, page }) => {
      const { username, password } = users.locked;

      await loginPage.login(username, password);

      await expect(page).not.toHaveURL(/.*inventory.html/);
      await expect(page).toHaveURL(/saucedemo/);
    });
  });
});