// tests/cart.spec.js
const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const InventoryPage = require('../pages/InventoryPage');
const CartPage = require('../pages/CartPage');
const { readTestData } = require('../utils/helpers');

const data = readTestData('testData.json');

test.describe('Cart Page', () => {

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login(data.validUser.username, data.validUser.password);
    await expect(page).toHaveURL(/inventory/);
  });

  test('@smoke Cart page opens correctly', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await inventoryPage.goToCart();

    await expect(page).toHaveURL(/cart/);
    await expect(cartPage.pageTitle).toHaveText('Your Cart');
  });

  test('@smoke Added product appears in cart', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.goToCart();

    const items = await cartPage.getCartItemNames();
    expect(items).toContain('Sauce Labs Backpack');
  });

  test('@regression Remove item from cart page', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.goToCart();
    await cartPage.removeItem('Sauce Labs Backpack');

    const isEmpty = await cartPage.isCartEmpty();
    expect(isEmpty).toBe(true);
  });

  test('@regression Continue shopping from cart', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await inventoryPage.goToCart();
    await cartPage.continueShopping();

    await expect(page).toHaveURL(/inventory/);
  });

  test('@regression Multiple items show correct count in cart', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    for (const product of data.products) {
      await inventoryPage.addProductToCart(product);
    }

    await inventoryPage.goToCart();

    const count = await cartPage.getCartItemCount();
    expect(count).toBe(data.products.length);
  });

});
