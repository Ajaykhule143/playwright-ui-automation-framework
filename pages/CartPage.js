// pages/CartPage.js
const BasePage = require('./BasePage');

class CartPage extends BasePage {
  constructor(page) {
    super(page);
    // Locators
    this.pageTitle        = page.locator('.title');
    this.cartItems        = page.locator('.cart_item');
    this.checkoutButton   = page.getByRole('button', { name: 'Checkout' });
    this.continueShopBtn  = page.getByRole('button', { name: 'Continue Shopping' });
    this.removeButtons    = page.locator('[data-test^="remove"]');
  }

  async getCartItemCount() {
    return await this.cartItems.count();
  }

  async getCartItemNames() {
    return await this.page.locator('.inventory_item_name').allTextContents();
  }

  async removeItem(productName) {
    const item = this.page.locator('.cart_item').filter({ hasText: productName });
    await item.locator('[data-test^="remove"]').click();
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }

  async continueShopping() {
    await this.continueShopBtn.click();
  }

  async isCartEmpty() {
    return (await this.cartItems.count()) === 0;
  }
}

module.exports = CartPage;
