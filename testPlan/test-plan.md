# SauceDemo E2E Purchase Flow Test Plan

## Application Overview

Comprehensive test plan for automating end-to-end product purchase flow validation on SauceDemo website, covering both positive purchase scenarios and negative login validation.

## Test Scenarios

### 1. E2E Purchase Flow Tests

**Seed:** `tests/seed.spec.ts`

#### 1.1. Positive Test Case: Successful Purchase Flow

**File:** `tests/e2e-purchase-flow/successful-purchase.spec.ts`

**Steps:**
  1. Navigate to SauceDemo website (https://www.saucedemo.com/)
    - expect: Login page should be displayed
    - expect: Username and Password fields should be visible
    - expect: Login button should be available
  2. Enter valid username 'standard_user' in the username field
    - expect: Username field should accept the input
    - expect: Text should be displayed in username field
  3. Enter valid password 'secret_sauce' in the password field
    - expect: Password field should accept the input
    - expect: Text should be masked in password field
  4. Click the Login button
    - expect: User should be redirected to product listing page
    - expect: URL should change to '/inventory.html'
    - expect: Products grid should be displayed
    - expect: Page title should show 'Swag Labs'
  5. Verify product listing page displays correctly
    - expect: At least 6 products should be visible
    - expect: Each product should have name, description, price, and 'Add to cart' button
    - expect: Shopping cart icon should be visible in header
    - expect: Products sorting dropdown should be available
  6. Add the first product (Sauce Labs Backpack) to cart by clicking 'Add to cart' button
    - expect: Shopping cart icon should show '1' item
    - expect: 'Add to cart' button should change to 'Remove' button
    - expect: Product should be added to cart successfully
  7. Click on the shopping cart icon to navigate to cart page
    - expect: Cart page should open
    - expect: URL should change to '/cart.html'
    - expect: Added product (Sauce Labs Backpack) should be visible
    - expect: Product quantity should show '1'
    - expect: Product price should show '$29.99'
  8. Verify cart page displays correct product information
    - expect: Product name: 'Sauce Labs Backpack'
    - expect: Quantity: '1'
    - expect: Price: '$29.99'
    - expect: 'Continue Shopping' and 'Checkout' buttons should be available
  9. Click the 'Checkout' button to proceed to checkout
    - expect: Checkout information page should be displayed
    - expect: URL should change to '/checkout-step-one.html'
    - expect: Form fields for First Name, Last Name, and Zip/Postal Code should be visible
    - expect: 'Continue' and 'Cancel' buttons should be available
  10. Enter 'John' in the First Name field
    - expect: First Name field should accept the input
    - expect: Text should be visible in the field
  11. Enter 'Doe' in the Last Name field
    - expect: Last Name field should accept the input
    - expect: Text should be visible in the field
  12. Enter '12345' in the Zip/Postal Code field
    - expect: Zip Code field should accept the input
    - expect: Text should be visible in the field
  13. Click the 'Continue' button
    - expect: Order overview page should be displayed
    - expect: URL should change to '/checkout-step-two.html'
    - expect: Order summary with product details should be shown
  14. Verify order overview page displays correct information
    - expect: Product: 'Sauce Labs Backpack' with quantity '1'
    - expect: Payment Information: 'SauceCard #31337'
    - expect: Shipping Information: 'Free Pony Express Delivery!'
    - expect: Item total: '$29.99'
    - expect: Tax: '$2.40'
    - expect: Total: '$32.39'
    - expect: 'Finish' and 'Cancel' buttons should be available
  15. Click the 'Finish' button to complete the purchase
    - expect: Order confirmation page should be displayed
    - expect: URL should change to '/checkout-complete.html'
    - expect: Success message 'Thank you for your order!' should be displayed
    - expect: Order dispatch message should be shown
    - expect: 'Back Home' button should be available
  16. Verify order confirmation page
    - expect: Heading: 'Checkout: Complete!'
    - expect: Success message: 'Thank you for your order!'
    - expect: Order dispatch confirmation: 'Your order has been dispatched, and will arrive just as fast as the pony can get there!'
    - expect: Pony Express delivery image should be displayed

#### 1.2. Negative Test Case: Invalid Login

**File:** `tests/e2e-purchase-flow/invalid-login.spec.ts`

**Steps:**
  1. Navigate to SauceDemo website (https://www.saucedemo.com/)
    - expect: Login page should be displayed
    - expect: Username and Password fields should be visible
    - expect: Login button should be available
  2. Enter invalid username 'invalid_user' in the username field
    - expect: Username field should accept the input
    - expect: Text should be displayed in username field
  3. Enter invalid password 'invalid_password' in the password field
    - expect: Password field should accept the input
    - expect: Text should be masked in password field
  4. Click the Login button
    - expect: Login should fail
    - expect: User should remain on login page
    - expect: Error message should be displayed: 'Epic sadface: Username and password do not match any user in this service'
    - expect: Username and password fields should be highlighted with error styling
  5. Verify error message is clearly visible and accessible
    - expect: Error message should be prominently displayed
    - expect: Error message should contain the text: 'Username and password do not match any user in this service'
    - expect: Error can be dismissed
    - expect: Form fields should still be editable for retry
