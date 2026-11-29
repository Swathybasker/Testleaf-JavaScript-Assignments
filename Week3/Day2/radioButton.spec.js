
const { test, expect } = require('@playwright/test');

test('LeafGround Radio Button Assignment', async ({ page }) => {
  await page.goto('https://leafground.com/radio.xhtml');

  // 1. Select Chrome
  await page.getByText('Chrome', { exact: true }).first().click();

  // 2. Find the default selected browser
  const browserRadios = page.getByRole('radio');
  console.log('Total radio buttons:', await browserRadios.count());

  // 3. Select an age group
  await page.getByText('21-40 Years', { exact: true }).last().click();

  // 4. Verify the selected age option
  await expect(
    page.getByText('21-40 Years', { exact: true }).last()
  ).toBeVisible();

  console.log('Radio Button assignment completed');
});
