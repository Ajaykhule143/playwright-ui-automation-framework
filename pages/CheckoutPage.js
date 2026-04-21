// pages/CheckoutPage.js
const BasePage = require('./BasePage');

class CheckoutPage extends BasePage {
  constructor(page) {
    super(page);
    // Step 1 Locators
    this.firstNameInput   = page.getByPlaceholder('First Name');
    this.lastNameInput    = page.getByPlaceholder('Last Name');
    this.postalCodeInput  = page.getByPlaceholder('Zip/Postal Code');
    this.continueButton   = page.getByRole('button', { name: 'Continue' });
    this.cancelButton     = page.getByRole('button', { name: 'Cancel' });
    this.errorMessage     = page.locator('[data-test="error"]');

    // Step 2 Locators
    this.finishButton     = page.getByRole('button', { name: 'Finish' });
    this.summaryTotal     = page.locator('.summary_total_label');
    this.summarySubtotal  = page.locator('.summary_subtotal_label');

    // Complete Locators
    this.completeHeader   = page.locator('.complete-header');
    this.completeText     = page.locator('.complete-text');
    this.backHomeButton   = page.getByRole('button', { name: 'Back Home' });
  }

  async fillCheckoutInfo(firstName, lastName, postalCode) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  async clickContinue() {
    await this.continueButton.click();
  }

  async clickFinish() {
    await this.finishButton.click();
  }

  async getOrderTotal() {
    return await this.summaryTotal.textContent();
  }

  async getCompleteMessage() {
    return await this.completeHeader.textContent();
  }

  async isOrderComplete() {
    return await this.completeHeader.isVisible();
  }

  async getErrorMessage() {
    return await this.errorMessage.textContent();
  }
}

module.exports = CheckoutPage;
