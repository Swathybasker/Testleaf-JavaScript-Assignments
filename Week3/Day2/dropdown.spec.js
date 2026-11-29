
const { test, expect } = require('@playwright/test');

test('LeafGround Dropdown Assignment', async ({ page }) => {
  await page.goto('https://leafground.com/select.xhtml');

  // 1. Select favourite automation tool
  const tool = page.locator('select.ui-selectonemenu');
  await tool.selectOption({ label: 'Playwright' });
  await expect(tool).toHaveValue('Playwright');

  // 2. Print all available options
  const options = tool.locator('option');
  console.log('Total options:', await options.count());

  for (const option of await options.all()) {
    console.log('Option:', await option.textContent());
  }

  // 3. Select country
  await page.locator('[id="j_idt87:country_label"]').click();
  await page.getByRole('option', { name: 'India' }).click();

  // 4. Verify city dropdown has loaded
await expect(page.locator('[id="j_idt87:city_label"]')).toBeVisible();

  // 5. Select three courses
  const course = page.getByRole('textbox', { name: 'Choose Course' });

await page.getByRole('button', { name: 'Show Options' }).click();
await page.getByRole('option', { name: 'Selenium WebDriver' }).click();

  // 6. Choose language
 await page.locator('[id="j_idt87:lang_label"]').click();
await page.getByRole('option', { name: 'English' }).click();

  // 7. Select Two
  await page.locator('[id="j_idt87:value_label"]').click();
  await page.locator('[id="j_idt87:value_panel"] li')
  .filter({ hasText: /^Two$/ })
  .click();

  console.log('Dropdown assignment completed');
});
