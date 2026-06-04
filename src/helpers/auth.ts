import { users } from '../data/users';
import { expect } from '../fixtures/pages.fixtures'
import { EXPECTED_TEXT } from '../data/constants';
import { Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';

export async function loginAsStandardUser(
  loginPage: LoginPage,
  productsPage: ProductsPage,
  page: Page
) {
  const { username, password } = users.standard;

  await loginPage.goto();
  await loginPage.login(username, password);

  await expect(page).toHaveURL(/.*inventory.html/);
  await expect(productsPage.pageTitle)
    .toContainText(EXPECTED_TEXT.INVENTORY_TITLE);
}