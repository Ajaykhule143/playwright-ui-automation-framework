// pages/LoginPage.js
const BasePage = require('./BasePage');

class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    // Locators
    this.usernameInput    = page.getByPlaceholder('Username');
    this.passwordInput    = page.getByPlaceholder('Password');
    this.loginButton      = page.getByRole('button', { name: 'Login' });
    this.errorMessage     = page.locator('[data-test="error"]');
    this.loginLogo        = page.locator('.login_logo');
  }

  async navigate() {
    await super.navigate('/');
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async getErrorMessage() {
    return await this.errorMessage.textContent();
  }

  async isLoginPageVisible() {
    return await this.loginLogo.isVisible();
  }
}

module.exports = LoginPage;
