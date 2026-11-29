const { test } = require('@playwright/test');

test('Create Lead', async ({ page }) => {

    await page.goto('http://leaftaps.com/opentaps/control/main');


await page.locator('#username').fill('democsr2');
await page.locator('#password').fill(process.env.LEAFTAPS_PASSWORD);
await page.locator('.decorativeSubmit').click();

await page.locator('a:has-text("CRM/SFA")').click();
await page.locator('a:text-is("Leads")').click();
await page.locator('a:text-is("Create Lead")').click();
await page.locator('#createLeadForm_companyName').fill('Testleaf');
await page.locator('#createLeadForm_firstName').fill('Swathy');
await page.locator('#createLeadForm_lastName').fill('Basker');
await page.locator('#createLeadForm_personalTitle').fill('Ms');
await page.locator('#createLeadForm_generalProfTitle').fill('QA Tester');
await page.locator('#createLeadForm_annualRevenue').fill('500000');
await page.locator('#createLeadForm_departmentName').fill('IT');
const sourceOptions = page.locator('#createLeadForm_dataSourceId option');

console.log("Source options:", await sourceOptions.count());
const count = await sourceOptions.count();

for (let i = 0; i < count; i++) {
    const text = await sourceOptions.nth(i).textContent();
    const value = await sourceOptions.nth(i).getAttribute('value');

    console.log("Source:", text.trim(), "Value:", value);

}
await page.locator('#createLeadForm_primaryPhoneNumber').fill('9876543210');

await page.locator('input[value="Create Lead"]').click();
});
