// tests/inventory.spec.js
const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const InventoryPage = require('../pages/InventoryPage');
const { readTestData, takeScreenshot } = require('../utils/helpers');

const data = readTestData('testData.json');

test.describe('Inventory / Products Page', () => {

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login(data.validUser.username, data.validUser.password);
    await expect(page).toHaveURL(/inventory/);
  });

  test('@smoke Products page displays 6 items', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const count = await inventoryPage.getProductCount();
    expect(count).toBe(6);
  });

  test('@smoke Add single product to cart', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.addProductToCart('Sauce Labs Backpack');

    const cartCount = await inventoryPage.getCartCount();
    expect(cartCount).toBe(1);
  });

  test('@regression Add multiple products to cart', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    for (const product of data.products) {
      await inventoryPage.addProductToCart(product);
    }

    const cartCount = await inventoryPage.getCartCount();
    expect(cartCount).toBe(data.products.length);
  });

  test('@regression Remove product from cart', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.removeProductFromCart('Sauce Labs Backpack');

    const cartCount = await inventoryPage.getCartCount();
    expect(cartCount).toBe(0);
  });

  test('@regression Sort products by price low to high', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.sortProducts('lohi');
    const prices = await inventoryPage.getAllProductPrices();

    for (let i = 0; i < prices.length - 1; i++) {
      expect(prices[i]).toBeLessThanOrEqual(prices[i + 1]);
    }
  });

  test('@regression Sort products by name A to Z', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.sortProducts('az');
    const names = await inventoryPage.getAllProductNames();
    const sorted = [...names].sort();

    expect(names).toEqual(sorted);
  });

  test('@smoke Take full page screenshot of inventory', async ({ page }) => {
    await takeScreenshot(page, 'inventory-page');
    // Screenshot taken — verify page is still loaded
    await expect(page).toHaveURL(/inventory/);
  });

  test('@regression Logout from inventory page', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.logout();

    await expect(page).toHaveURL('/');
  });

});
