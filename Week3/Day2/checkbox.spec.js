
const { test, expect } = require('@playwright/test');

test('LeafGround Checkbox Assignment', async ({ page }) => {
  await page.goto('https://leafground.com/checkbox.xhtml');

  // Basic checkbox
  await page.getByText('Basic Checkbox').click();

  // Notification checkbox
  await page.getByText('Ajax').first().click();

  // Select a favourite language
  await page.getByText('Java', { exact: true }).first().click();

  // Tri-state checkbox
  await page.getByText('Tri State Checkbox').click();

  // Toggle switch
  await page.getByText('Toggle Switch').click();

  // Verify disabled checkbox
  const disabledCheckbox = page.locator('.ui-chkbox').filter({
    has: page.locator('input:disabled')
  });
  await expect(disabledCheckbox.first()).toBeVisible();

  console.log('Checkbox interactions completed');
});
