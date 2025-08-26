import {expect, test} from '@playwright/test';

test('LOGIN-001',async ({page})=>{
console.log("As a user, I want to login with valid credentials so that I can access the inventory page");
await page.goto('https://www.saucedemo.com/');
await page.getByPlaceholder('Username').click();
await page.getByPlaceholder('Username').fill('standard_user');
await page.getByPlaceholder('Password').click();
await page.getByPlaceholder('Password').fill('secret_sauce');
await page.getByRole('button', {name: 'Login'}).click();
await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
await expect(
    page.locator('.header_secondary_container').filter({ has: page.getByText('Products') })).toBeVisible();
await expect(page.getByText('Products')).toHaveText('Products');

const pageTitleLogo = page.getByText('Swag Labs');
await expect(pageTitleLogo).toBeVisible();
console.log("Login successful and navigated to inventory page");
console.log("Test case LOGIN-001 passed");
console.log("Page Title: ", pageTitleLogo);
await page.waitForTimeout(3000);
});

test('LOGIN-002',async ({page})=>{
  console.log("As a user, I want to login with invalid credentials so that I can see an error message");
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').click();
  await page.getByPlaceholder('Username').pressSequentially('standard_user');
  await page.getByPlaceholder('Password').click();
  await page.getByPlaceholder('Password').fill('not_a_valid_password');
  await page.getByRole('button', {name: 'Login'}).click();
  const errorMessage = page.locator('[data-test="error"]').first();
  await expect(errorMessage).toBeVisible();
  await expect(errorMessage).toHaveText('Epic sadface: Username and password do not match any user in this service');
  console.log("Error message displayed as expected for invalid credentials");
  console.log("Test case LOGIN-002 passed");
  console.log("Error Message: ", await errorMessage.textContent());
  await page.waitForTimeout(3000);
  });

  test('LOGIN-003',async ({page})=>{
    console.log("As a user, I want to login with empty credentials so that I can see an error message");
    await page.goto('https://www.saucedemo.com/');
    await page.getByPlaceholder('Username').click();
    await page.getByPlaceholder('Username').fill('invalid_user');
    await page.getByPlaceholder('Password').click();
    await page.getByPlaceholder('Password').fill('');
    await page.getByRole('button', {name: 'Login'}).click();
    const errorMessage = page.locator('[data-test="error"]').first();
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toHaveText('Epic sadface: Password is required');
    console.log("Error message displayed as expected for empty credentials");
    console.log("Test case LOGIN-003 passed");
    console.log("Error Message: ", await errorMessage.textContent());
    await page.waitForTimeout(3000);
});

