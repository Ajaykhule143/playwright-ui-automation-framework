// pages/InventoryPage.js
const BasePage = require('./BasePage');

class InventoryPage extends BasePage {
  constructor(page) {
    super(page);
    // Locators
    this.pageTitle        = page.locator('.title');
    this.productList      = page.locator('.inventory_item');
    this.sortDropdown     = page.locator('[data-test="product-sort-container"]');
    this.cartIcon         = page.locator('.shopping_cart_link');
    this.cartBadge        = page.locator('.shopping_cart_badge');
    this.burgerMenu       = page.getByRole('button', { name: 'Open Menu' });
    this.logoutLink       = page.locator('#logout_sidebar_link');
  }

  async getPageTitle() {
    return await this.pageTitle.textContent();
  }

  async getProductCount() {
    return await this.productList.count();
  }

  async addProductToCart(productName) {
    const product = this.page.locator('.inventory_item').filter({ hasText: productName });
    await product.getByRole('button', { name: /add to cart/i }).click();
  }

  async removeProductFromCart(productName) {
    const product = this.page.locator('.inventory_item').filter({ hasText: productName });
    await product.getByRole('button', { name: /remove/i }).click();
  }

  async sortProducts(option) {
    await this.sortDropdown.selectOption(option);
  }

  async getCartCount() {
    const badge = this.cartBadge;
    if (await badge.isVisible()) {
      return parseInt(await badge.textContent());
    }
    return 0;
  }

  async goToCart() {
    await this.cartIcon.click();
  }

  async logout() {
    await this.burgerMenu.click();
    await this.logoutLink.click();
  }

  async getAllProductNames() {
    const names = await this.page.locator('.inventory_item_name').allTextContents();
    return names;
  }

  async getAllProductPrices() {
    const prices = await this.page.locator('.inventory_item_price').allTextContents();
    return prices.map(p => parseFloat(p.replace('$', '')));
  }
}

module.exports = InventoryPage;
