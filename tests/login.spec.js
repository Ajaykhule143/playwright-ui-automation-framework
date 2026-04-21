// tests/login.spec.js
const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const InventoryPage = require('../pages/InventoryPage');
const { readTestData } = require('../utils/helpers');

const data = readTestData('testData.json');

test.describe('Login Module', () => {

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
  });

  test('@smoke Valid login with correct credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.login(data.validUser.username, data.validUser.password);

    await expect(page).toHaveURL(/inventory/);
    await expect(inventoryPage.pageTitle).toHaveText('Products');
  });

  test('@regression Login with invalid credentials shows error', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login(data.invalidUser.username, data.invalidUser.password);

    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Username and password do not match');
  });

  test('@regression Locked user cannot login', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login(data.lockedUser.username, data.lockedUser.password);

    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Sorry, this user has been locked out');
  });

  test('@regression Login with empty username shows error', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login('', data.validUser.password);

    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Username is required');
  });

  test('@regression Login with empty password shows error', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login(data.validUser.username, '');

    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Password is required');
  });

  test('@smoke Login page title is correct', async ({ page }) => {
    await expect(page).toHaveTitle('Swag Labs');
  });

});
