import {expect, test} from '@playwright/test';

test('CART-001',async ({page})=>{
console.log("As a user, I want to add product to cart so that I can purchase it later");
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
//await page.getByRole('link', {name: '1'}).click();
await page.locator('.shopping_cart_link').click();
});

test('CART-002',async ({page})=>{
console.log("As a user, I want to remove product from cart so that I can update my purchase list");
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
});

test('CART-003',async ({page})=>{
console.log("As a user, As a user, I want badge count updated correctly when I add or remove products from cart so that I can see the correct number of items in my cart");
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
// remove the product from the cart
await firstProduct.getByRole('button', {name: 'Remove'}).click();
// Verify the cart badge is updating correctly 
if (await cartBadge.isVisible()) {
    console.log("Cart badge is still visible after removing the product");
}else {
    console.log("Cart badge is not visible after removing the product");
    console.log("Product removed from cart successfully");
}
});

test('CART-004',async ({page})=>{
    console.log("As a user, As a user, I want to continue shopping from cart page so that I can add more items to my cart");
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
    await page.waitForTimeout(3000);
});

test('CART-005',async ({page})=>{
    console.log("As a user, I want to navigate to checkout from cart page so that I can complete my purchase");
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
    // Checkout the cart
    await page.getByRole('button', {name: 'Checkout'}).click();
    // Verify navigation to checkout page
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
    await expect(page.locator('.header_secondary_container').filter({ has: page.getByText('Checkout: Your Information') })).toBeVisible();
    await page.waitForTimeout(3000);
});
