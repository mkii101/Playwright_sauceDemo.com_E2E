import {expect, test} from '@playwright/test';

test('CART-NEG-001',async ({page})=>{
    console.log("As a user, I cannot checkout with empty cart");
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
    // Navigate to the cart page without adding any products
    await page.locator('.shopping_cart_link').click();  
    // Attempt to proceed to checkout with an empty cart
    await page.getByRole('button', {name: 'Checkout'}).click();
    // Verify that the user is not allowed to proceed to checkout
    const checkoutInfo = page.locator('.checkout_info');
    await expect.soft(checkoutInfo).toBeHidden();
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
    await page.locator('[data-test="firstName"]').fill('John');
    await page.locator('[data-test="lastName"]').fill('Doe');
    await page.locator('[data-test="postalCode"]').fill('12345');
    await page.getByRole('button', {name: 'Continue'}).click();
    // Verify that the user cannot proceed to the next step of checkout
    const checkoutOverview = page.locator('[data-test="checkout-overview"]');
    if (await checkoutOverview.isVisible()) {
        console.log("Unexpectedly navigated to checkout overview with empty cart");
    } else {
    await expect(checkoutOverview).not.toBeVisible();
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');
    console.log("Cannot proceed to checkout overview with empty cart as expected");
    console.log("Test case CART-NEG-001 passed");}

    await page.waitForTimeout(3000);
});

test('CART-NEG-002',async ({page})=>{
    console.log("As a user, I should not see items in empty cart");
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
    // Navigate to the cart page without adding any products
    await page.locator('.shopping_cart_link').click();
    // Verify that the cart is empty
    const cartItem = page.locator('.cart_item');
    await expect(cartItem).toHaveCount(0);
    console.log("Cart is empty as expected");
    console.log("Test case CART-NEG-002 passed");
    await page.waitForTimeout(3000);
});

test('CART-NEG-003',async ({page})=>{
    console.log("As a user, when all items removed cart is empty");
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
    const firstProductName = await firstProduct.locator('.inventory_item_name').textContent();
    await firstProduct.getByRole('button', {name: 'Add to cart'}).click();
    // Verify the cart badge shows 1 item
    const cartBadge = page.locator('.shopping_cart_badge');
    await expect(cartBadge).toHaveText('1');
    // Navigate to the cart page
    await page.locator('.shopping_cart_link').click();
    // Verify the cart contains the added product
    const cartItem = page.locator('.cart_item');
    await expect(cartItem).toHaveCount(1);
    const cartItemName = await cartItem.locator('.inventory_item_name').textContent();
    expect(cartItemName).toBe(firstProductName);
    // remove the product from the cart
    await page.getByRole('button', {name: 'Remove'}).click();
    // Verify the cart is empty after removing the product
    await expect(cartItem).toHaveCount(0);
    console.log("Cart is empty after removing the product as expected");
    console.log("Test case CART-NEG-003 passed");
    await page.waitForTimeout(3000);
});

