// tests/checkout.spec.js
const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const InventoryPage = require('../pages/InventoryPage');
const CartPage = require('../pages/CartPage');
const CheckoutPage = require('../pages/CheckoutPage');
const { readTestData } = require('../utils/helpers');

const data = readTestData('testData.json');

test.describe('Checkout Flow - E2E', () => {

  test.beforeEach(async ({ page }) => {
    // Login and add product
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.navigate();
    await loginPage.login(data.validUser.username, data.validUser.password);
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.goToCart();
  });

  test('@smoke Complete checkout flow successfully', async ({ page }) => {
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);
    const { firstName, lastName, postalCode } = data.checkoutInfo;

    await cartPage.proceedToCheckout();
    await checkoutPage.fillCheckoutInfo(firstName, lastName, postalCode);
    await checkoutPage.clickContinue();
    await checkoutPage.clickFinish();

    const message = await checkoutPage.getCompleteMessage();
    expect(message).toContain('Thank you for your order');
  });

  test('@regression Checkout without first name shows error', async ({ page }) => {
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await cartPage.proceedToCheckout();
    await checkoutPage.fillCheckoutInfo('', 'Khule', '411001');
    await checkoutPage.clickContinue();

    const error = await checkoutPage.getErrorMessage();
    expect(error).toContain('First Name is required');
  });

  test('@regression Checkout without postal code shows error', async ({ page }) => {
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await cartPage.proceedToCheckout();
    await checkoutPage.fillCheckoutInfo('Ajay', 'Khule', '');
    await checkoutPage.clickContinue();

    const error = await checkoutPage.getErrorMessage();
    expect(error).toContain('Postal Code is required');
  });

  test('@regression Order summary shows correct total', async ({ page }) => {
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);
    const { firstName, lastName, postalCode } = data.checkoutInfo;

    await cartPage.proceedToCheckout();
    await checkoutPage.fillCheckoutInfo(firstName, lastName, postalCode);
    await checkoutPage.clickContinue();

    const total = await checkoutPage.getOrderTotal();
    expect(total).toContain('Total:');
  });

  test('@smoke Cancel checkout returns to cart', async ({ page }) => {
    const cartPage = new CartPage(page);

    await cartPage.proceedToCheckout();
    await page.getByRole('button', { name: 'Cancel' }).click();

    await expect(page).toHaveURL(/cart/);
  });

});
