
const { test, expect } = require('@playwright/test');

test('Create Salesforce Account using XPath', async ({ page }) => {
  test.setTimeout(120000);

  await page.goto('https://login.salesforce.com/');

  // Login
  await page.locator('xpath=//a[normalize-space()="Log In with Username"]').click();
  await page.locator('xpath=//input[@id="username"]').fill(process.env.SF_USERNAME);
  await page.locator('xpath=//input[@id="username"]').press('Enter');


  await page.locator('xpath=//input[@id="password"]').fill(process.env.SF_PASSWORD);
  await page.locator('xpath=//input[@id="Login"]').click();

  // App Launcher
  await page.locator('xpath=//button[@title="App Launcher"]').click();
  await page.locator('xpath=//*[normalize-space()="View All"]').click();

  // Search Accounts
  await page.locator('xpath=//input[@placeholder="Search apps or items..."]').fill('Accounts');
  await page.locator('xpath=//*[normalize-space()="Accounts"]').last().click();

  // Create Account
  await page.locator('xpath=//a[normalize-space()="New"]').click();

  const accountName = `Testleaf Account ${Date.now()}`;

  await page.locator('xpath=//input[@name="Name"]').fill(accountName);

  // Select dropdown values
  for (const [field, value] of [
    ['Rating', 'Hot'],
    ['Type', 'Prospect'],
    ['Industry', 'Technology'],
    ['Ownership', 'Private']
  ]) {
    await page.locator(`xpath=//button[@aria-label="${field}"]`).click();
    await page.locator(`xpath=//*[@role="option"]//*[normalize-space()="${value}"]`).click();
  }

  // Save
  await page.locator('xpath=//button[@name="SaveEdit"]').click();

  // Verify Account
  await expect(page.getByText(accountName, { exact: true })).toBeVisible();

  console.log('Account created successfully:', accountName);
});
