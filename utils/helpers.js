// utils/helpers.js

const { expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

/**
 * Take screenshot and save to specific folder
 */
async function takeScreenshot(page, name) {
  const dir = 'test-results/screenshots';
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  await page.screenshot({
    path: `${dir}/${name}_${Date.now()}.png`,
    fullPage: true
  });
}

/**
 * Take element screenshot
 */
async function takeElementScreenshot(locator, name) {
  const dir = 'test-results/screenshots';
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  await locator.screenshot({ path: `${dir}/${name}_${Date.now()}.png` });
}

/**
 * Read test data from JSON file
 */
function readTestData(filename) {
  const filePath = path.join(__dirname, '../test-data', filename);
  return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}

/**
 * Wait for element to be visible with custom timeout
 */
async function waitForElement(locator, timeout = 10000) {
  await expect(locator).toBeVisible({ timeout });
}

/**
 * Scroll to element and click
 */
async function scrollAndClick(locator) {
  await locator.scrollIntoViewIfNeeded();
  await locator.click();
}

/**
 * Retry a function n times
 */
async function retryAction(action, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      await action();
      return;
    } catch (e) {
      if (i === retries - 1) throw e;
      console.log(`Retry attempt ${i + 1}`);
    }
  }
}

module.exports = {
  takeScreenshot,
  takeElementScreenshot,
  readTestData,
  waitForElement,
  scrollAndClick,
  retryAction
};
