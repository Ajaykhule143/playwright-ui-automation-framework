# 🎭 Playwright UI Automation Framework

A production-ready UI test automation framework built with **Playwright (JavaScript)** using the **Page Object Model (POM)** design pattern for [SauceDemo](https://www.saucedemo.com).

---

## 🚀 Tech Stack

| Tool | Purpose |
|------|---------|
| Playwright JS | UI Test Automation |
| Page Object Model | Framework Design Pattern |
| Allure Reports | Test Reporting |
| GitHub Actions | CI/CD Pipeline |
| Node.js | Runtime |

---

## 📁 Project Structure

```
playwright-ui-framework/
│
├── pages/                  # Page Object Classes
│   ├── BasePage.js         # Common methods for all pages
│   ├── LoginPage.js        # Login page actions & locators
│   ├── InventoryPage.js    # Products page actions & locators
│   ├── CartPage.js         # Cart page actions & locators
│   └── CheckoutPage.js     # Checkout page actions & locators
│
├── tests/                  # Test Specs
│   ├── login.spec.js       # Login test cases
│   ├── inventory.spec.js   # Inventory/Products test cases
│   ├── cart.spec.js        # Cart test cases
│   └── checkout.spec.js    # End-to-End checkout test cases
│
├── utils/
│   └── helpers.js          # Reusable utility functions
│
├── test-data/
│   └── testData.json       # Test data (credentials, products)
│
├── .github/workflows/
│   └── playwright.yml      # GitHub Actions CI/CD pipeline
│
├── playwright.config.js    # Playwright configuration
├── package.json
└── README.md
```

---

## ⚙️ Setup & Installation

```bash
# 1. Clone the repository
git clone https://github.com/Ajaykhule143/playwright-ui-automation-framework.git
cd playwright-ui-automation-framework

# 2. Install dependencies
npm install

# 3. Install Playwright browsers
npx playwright install
```

---

## ▶️ Running Tests

```bash
# Run all tests
npm test

# Run in headed mode (see browser)
npm run test:headed

# Run only smoke tests
npm run test:smoke

# Run only regression tests
npm run test:regression

# Run in debug mode (Playwright Inspector)
npm run test:debug

# Open HTML report
npm run report
```

---

## 📊 Reports

- **HTML Report** → `html-report/index.html`
- **Allure Report** → Run `npm run allure:generate` then `npm run allure:open`
- **Trace Viewer** → `npx playwright show-trace test-results/.../trace.zip`

---

## 🧪 Test Coverage

| Module | Test Cases |
|--------|-----------|
| Login | Valid login, invalid credentials, locked user, empty fields |
| Inventory | Product count, add/remove cart, sort by price & name, logout |
| Cart | Add items, remove items, continue shopping |
| Checkout | Complete E2E flow, validation errors, order total |

---

## 🔁 CI/CD

Tests run automatically on every **push** and **pull request** via **GitHub Actions**.
Reports are uploaded as artifacts after each run.

---

## 👤 Author

**Ajay Khule** — QA Test Engineer  
[LinkedIn](https://www.linkedin.com/in/ajay-khule-207711258) | [GitHub](https://github.com/Ajaykhule143/)
