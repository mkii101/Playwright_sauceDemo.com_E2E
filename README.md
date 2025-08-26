# E2E Automation Tests for saucedemo.com

This project implements end-to-end (E2E) automated tests for [saucedemo.com](https://www.saucedemo.com/) using [Playwright](https://playwright.dev/).

## Purpose

The purpose of this project is to automate and validate key user flows and edge cases for saucedemo.com, as described in the test cases below. These tests ensure the login, cart, and checkout functionalities work as expected across multiple browsers.

## Test Cases

| Test ID         | User Story                                                                 | Expected Result                         | Status  |
|-----------------|----------------------------------------------------------------------------|-----------------------------------------|---------|
| LOGIN-001       | Login with valid credentials                                               | User logged in successfully             | Pass    |
| LOGIN-002       | Error with invalid credentials                                             | Error message displayed                 | Pass    |
| LOGIN-003       | Error when password is missing                                             | Error "Password is required"            | Pass    |
| CART-001        | Add product to cart                                                        | Item added successfully                 | Pass    |
| CART-002        | Remove product from cart                                                   | Product removed                         | Pass    |
| CART-003        | Badge count updated correctly                                              | Correct badge count                     | Pass    |
| CART-004        | Continue shopping from cart                                                | Back to product list                    | Pass    |
| CART-005        | Proceed to checkout from cart                                              | Redirect to checkout page               | Pass    |
| CART-NEG-001    | Cannot checkout with empty cart                                            | Checkout blocked                        | Failed  |
| CART-NEG-002    | Should not see items in empty cart                                         | Empty cart page                         | Pass    |
| CART-NEG-003    | When all items removed, cart is empty                                      | Cart cleared                            | Pass    |
| CHECKOUT-001    | Complete checkout successfully                                             | Checkout completed                      | Pass    |
| CHECKOUT-002    | Cancel checkout and return to cart                                         | Returned to cart                        | Pass    |

## Project Structure

```
.
├── .gitignore
├── package.json
├── playwright.config.ts
├── tests/
│   ├── Cart.spec.ts
│   ├── CartNegative.spec.ts
│   ├── Checkout.spec.ts
│   └── Login.spec.ts
├── tests-examples/
│   └── demo-todo-app.spec.ts
├── playwright-report/
│   └── index.html
├── test-results/
└── .github/
    └── workflows/
        └── playwright.yml
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16+ recommended)
- [npm](https://www.npmjs.com/)

### Installation

1. Clone the repository:
    ```sh
    git clone <repo-url>
    cd <repo-directory>
    ```

2. Install dependencies:
    ```sh
    npm install
    ```

3. Install Playwright browsers:
    ```sh
    npx playwright install
    ```

## Running Tests

To run all tests:
```sh
npx playwright test
```

To run a specific test file:
```sh
npx playwright test tests/Cart.spec.ts
```

## Viewing Test Reports

After running tests, view the HTML report:
```sh
npx playwright show-report
```
Or open [playwright-report/index.html](playwright-report/index.html) in your browser.

## Continuous Integration

Tests are automatically run on GitHub Actions via [`.github/workflows/playwright.yml`](.github/workflows/playwright.yml).

## Configuration

Test settings are defined in [playwright.config.ts](playwright.config.ts).

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.