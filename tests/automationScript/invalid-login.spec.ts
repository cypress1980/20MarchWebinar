// spec: testPlan/test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('E2E Purchase Flow Tests', () => {
  test('Invalid Login', async ({ page }) => {
    // Navigate to SauceDemo website
    await page.goto('https://www.saucedemo.com/');

    // Enter invalid username 'invalid_user' in the username field
    await page.locator('[data-test="username"]').fill('invalid_user');

    // Enter invalid password 'invalid_password' in the password field
    await page.locator('[data-test="password"]').fill('invalid_password');

    // Click the Login button
    await page.locator('[data-test="login-button"]').click();

    // Verify error message is displayed: 'Epic sadface: Username and password do not match any user in this service'
    await expect(page.getByText('Epic sadface: Username and password do not match any user in this service')).toBeVisible();

    // Verify user remains on login page
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });
});