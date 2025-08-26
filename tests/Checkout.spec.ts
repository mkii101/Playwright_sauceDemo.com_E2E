import {expect, test} from '@playwright/test';

test('CHECKOUT-001',async ({page})=>{
    console.log("As a user, I want to complete checkout successfully so that I can receive my products");
    await page.goto('https://www.saucedemo.com/');
    await page.getByPlaceholder('Username').click();
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').click();
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', {name: 'Login'}).click();
    // Verify successful login
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await expect(
        page.locator('.header_secondary_container').filter({ has: page.getByText('Products') })).toBeVisible();
    // Count the number of products displayed
    await expect(page.locator('.inventory_item')).toHaveCount(6);
    // Add the first product to the cart
    const firstProduct = page.locator('.inventory_item').first();
    await firstProduct.getByRole('button', {name: 'Add to cart'}).click();
    // Verify the cart badge shows 1 item
    const cartBadge = page.locator('.shopping_cart_badge');
    await expect(cartBadge).toHaveText('1');
    // Navigate to the cart page
    await page.locator('.shopping_cart_link').click();
    // Verify the cart contains the added product
    const cartItem = page.locator('.cart_item');
    await expect(cartItem).toHaveCount(1);
    // Checkout the cart
    await page.getByRole('button', {name: 'Checkout'}).click();
    // Fill in checkout information
    await page.getByPlaceholder('First Name').click();
    await page.getByPlaceholder('First Name').fill('John');
    await page.getByPlaceholder('Last Name').click();
    await page.getByPlaceholder('Last Name').fill('Doe');
    await page.getByPlaceholder('Zip/Postal Code').click();
    await page.getByPlaceholder('Zip/Postal Code').fill('12345');
    await page.getByRole('button', {name: 'Continue'}).click();
    // Finish the checkout
    await page.getByRole('button', {name: 'Finish'}).click();
    // Verify checkout complete
    const checkoutCompleteMessage = page.locator('.complete-header');
    await expect(checkoutCompleteMessage).toBeVisible();
    await expect(checkoutCompleteMessage).toHaveText('Thank you for your order!');
    console.log("Checkout completed successfully");
    console.log("Test case CHECKOUT-001 passed");
    console.log("Checkout Complete Message: ", await checkoutCompleteMessage.textContent());
    await page.waitForTimeout(3000);
});

test('CHECKOUT-002',async ({page})=>{
    console.log("As a user, I want to cancel checkout and return to cart so that I can modify my order");
    await page.goto('https://www.saucedemo.com/');
    await page.getByPlaceholder('Username').click();
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').click();
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', {name: 'Login'}).click();
    // Verify successful login
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await expect(
        page.locator('.header_secondary_container').filter({ has: page.getByText('Products') })).toBeVisible();
    // Count the number of products displayed
    await expect(page.locator('.inventory_item')).toHaveCount(6);
    // Add the first product to the cart
    const firstProduct = page.locator('.inventory_item').first();
    await firstProduct.getByRole('button', {name: 'Add to cart'}).click();
    // Verify the cart badge shows 1 item
    const cartBadge = page.locator('.shopping_cart_badge');
    await expect(cartBadge).toHaveText('1');
    // Navigate to the cart page
    await page.locator('.shopping_cart_link').click();
    // Verify the cart contains the added product
    const cartItem = page.locator('.cart_item');
    await expect(cartItem).toHaveCount(1);
    // Checkout the cart
    await page.getByRole('button', {name: 'Checkout'}).click();
    // Cancel the checkout
    await page.getByRole('button', {name: 'Cancel'}).click();
    // Verify returned to cart page
    await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
    await expect(cartItem).toHaveCount(1);
    console.log("Checkout cancelled and returned to cart successfully");
    console.log("Test case CHECKOUT-002 passed");
    await page.waitForTimeout(3000);
});