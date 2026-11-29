
const { test, expect } = require('@playwright/test');

test('Playwright Auto Waiting Assignment', async ({ page }) => {
  await page.goto('https://leafground.com/waits.xhtml');

  // Wait for the button to become visible
  await page.getByRole('button', { name: 'Click' }).first().click();

  // Verify the new button appears
  await expect(
    page.getByRole('button', { name: 'I am here', exact: true })
  ).toBeVisible({ timeout: 15000 });

  console.log('Auto Waiting assignment completed');
});
