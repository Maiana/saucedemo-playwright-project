import { userProfiles } from '../src/data/users';
import { test, expect } from '../src/fixtures/pages.fixtures'
import { EXPECTED_TEXT } from '../src/data/constants';
import { loginAsStandardUser } from '../src/helpers/auth'
import { expectProductToMatch } from '../src/helpers/productAssertions';

test.describe('Purchase Flow', () => {
  
  test.beforeEach(async ({loginPage, productsPage, page}) => {
    await loginAsStandardUser(loginPage, productsPage, page);
  });

  test('@Critical should complete a purchase successfully', async ({
    productsPage,
    cartPage,
    checkoutInformationPage,
    checkoutOverviewPage,
    checkoutCompletePage,
    page,
  }) => {

    // =========================================================
    // STEP 1: Select product and add to cart
    // =========================================================
    
    const selectedProduct = await test.step('Select product and add to cart', async () => {
      const product = await productsPage.getProductData(0);
      await productsPage.addProduct(0);
      return product;
    });

    // =========================================================
    // STEP 2: Validate cart
    // =========================================================

    await test.step('Validate cart contents', async () => {
      await productsPage.openCart();

      const cartProduct = await cartPage.getCartProductData(0);

      expectProductToMatch(cartProduct, selectedProduct);
    
      await cartPage.clickCheckout();
    });

    // =========================================================
    // STEP 3: Checkout information
    // =========================================================

    await test.step('Fill checkout information', async () => {
      await expect(page).toHaveURL(/.*checkout-step-one.html/);
      await expect(checkoutInformationPage.pageTitle)
              .toContainText(EXPECTED_TEXT.CHECKOUT_INFORMATION_TITLE); 

      const { firstName, lastName, postalCode }  = userProfiles.standard;
      await checkoutInformationPage.fillInformation(
        firstName,
        lastName,
        postalCode
      );

      await checkoutInformationPage.continueCheckout();
  });

    // =========================================================
    // STEP 4: Checkout overview
    // =========================================================

    await test.step('Validate overview page product', async () => {
      await expect(page).toHaveURL(/.*checkout-step-two.html/);
      await expect(checkoutOverviewPage.pageTitle)
              .toContainText(EXPECTED_TEXT.CHECKOUT_OVERVIEW_TITLE);

      const overviewProduct =
        await checkoutOverviewPage.getProductData(0);

      expectProductToMatch(overviewProduct, selectedProduct);  
    });

    // =========================================================
    // STEP 5: Validate totals
    // =========================================================
    await test.step('Validate totals calculation', async () => {
      const totals = await checkoutOverviewPage.getTotals();

      const productPrice = Number(selectedProduct.price.replace('$', ''));

      expect(totals.itemTotal).toBe(productPrice);

      expect(totals.tax).toBe(2.40);

      const expectedTotal = Number(
        (totals.itemTotal + totals.tax).toFixed(2)
      );

      expect(totals.total).toBe(expectedTotal);
    });

    // =========================================================
    // STEP 6: Complete purchase
    // =========================================================

    await test.step('Finish purchase', async () => {
      await checkoutOverviewPage.clickFinish();

      await expect(page).toHaveURL(/.*checkout-complete.html/);
      await expect(checkoutCompletePage.pageTitle)
              .toContainText(EXPECTED_TEXT.CHECKOUT_COMPLETE_TITLE);
      
      await expect(productsPage.cartBadge).toBeHidden();
    });
  });
});