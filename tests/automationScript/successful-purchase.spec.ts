// spec: testPlan/test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('E2E Purchase Flow Tests', () => {
  test('Successful Purchase Flow', async ({ page }) => {
    // Navigate to SauceDemo website
    await page.goto('https://www.saucedemo.com/');

    // Enter valid username 'standard_user' in the username field
    await page.locator('[data-test="username"]').fill('standard_user');

    // Enter valid password 'secret_sauce' in the password field
    await page.locator('[data-test="password"]').fill('secret_sauce');

    // Click the Login button
    await page.locator('[data-test="login-button"]').click();

    // Add the first product (Sauce Labs Backpack) to cart by clicking 'Add to cart' button
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // Click on the shopping cart icon to navigate to cart page
    await page.locator('[data-test="shopping-cart-link"]').click();

    // Click the 'Checkout' button to proceed to checkout
    await page.locator('[data-test="checkout"]').click();

    // Enter 'John' in the First Name field
    await page.locator('[data-test="firstName"]').fill('John');

    // Enter 'Doe' in the Last Name field
    await page.locator('[data-test="lastName"]').fill('Doe');

    // Enter '12345' in the Zip/Postal Code field
    await page.locator('[data-test="postalCode"]').fill('12345');

    // Click the 'Continue' button
    await page.locator('[data-test="continue"]').click();

    // Click the 'Finish' button to complete the purchase
    await page.locator('[data-test="finish"]').click();

    // Verify order confirmation page shows "Thank you for your order!" message
    await expect(page.getByText('Thank you for your order!')).toBeVisible();
  });
});