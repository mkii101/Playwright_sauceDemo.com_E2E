# E2E Automation Tests for saucedemo.com

This repository contains end-to-end (E2E) automated tests for [saucedemo.com](https://www.saucedemo.com/) using [Playwright](https://playwright.dev/).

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

## Test Cases

- **Login:** Valid and invalid login scenarios ([`tests/Login.spec.ts`](tests/Login.spec.ts))
- **Cart:** Add, remove, and verify products in the cart ([`tests/Cart