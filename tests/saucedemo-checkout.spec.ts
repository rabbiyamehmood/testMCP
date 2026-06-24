import { test, expect } from '@playwright/test';

test('SauceDemo Checkout Flow', async ({ page }) => {
  // Navigate to the website
  await page.goto('https://www.saucedemo.com/');

  // Verify login page is loaded
  await expect(page).toHaveTitle('Swag Labs');

  // Login with standard_user
  await page.fill('[data-test="username"]', 'standard_user');
  await page.fill('[data-test="password"]', 'secret_sauce');
  await page.click('[data-test="login-button"]');

  // Wait for products page to load
  await page.waitForSelector('[data-test="inventory-container"]');

  // Add items to cart - adding first 3 items
  const addToCartButtons = await page.locator('[data-test="add-to-cart-button"]');
  const buttonCount = await addToCartButtons.count();
  
  for (let i = 0; i < Math.min(3, buttonCount); i++) {
    await page.locator('[data-test="add-to-cart-button"]').nth(i).click();
  }

  // Click on cart icon to go to cart
  await page.click('[data-test="shopping-cart-link"]');

  // Verify cart page is loaded
  await expect(page).toHaveURL(/.*cart.html/);
  await expect(page.locator('[data-test="cart-list"]')).toBeVisible();

  // Click on checkout button
  await page.click('[data-test="checkout"]');

  // Wait for checkout page to load
  await expect(page).toHaveURL(/.*checkout-step-one.html/);

  // Fill in checkout details
  await page.fill('[data-test="firstName"]', 'John');
  await page.fill('[data-test="lastName"]', 'Doe');
  await page.fill('[data-test="postalCode"]', '12345');

  // Click continue button
  await page.click('[data-test="continue"]');

  // Verify checkout overview page is loaded
  await expect(page).toHaveURL(/.*checkout-step-two.html/);

  // Click finish button to complete the purchase
  await page.click('[data-test="finish"]');

  // Verify order completion page
  await expect(page).toHaveURL(/.*checkout-complete.html/);
  await expect(page.locator('[data-test="complete-header"]')).toContainText('Thank you for your order');
});
