# Sauce Demo E2E Test Automation

An automated end-to-end test suite for the Sauce Demo website using Playwright and the Playwright MCP (Model Context Protocol) server.

## Project Structure

```
test-mcp/
├── package.json                          # Project dependencies and scripts
├── playwright.config.ts                  # Playwright configuration
├── README.md                             # Project documentation
└── tests/
    ├── example.spec.ts                   # Example Playwright test
    └── saucedemo-checkout.spec.ts        # Sauce Demo checkout flow test
```

## Project Overview

This project automates the complete checkout flow on the Sauce Demo website:
- Navigate to https://www.saucedemo.com/
- Login with test credentials
- Add items to cart
- Complete the checkout process
- Verify order completion

## Technology Stack

- **Playwright**: ^1.61.1 - Browser automation framework
- **Node.js**: Runtime environment
- **TypeScript**: Language for test scripts

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <your-repo-url>
cd test-mcp
```

2. Install dependencies
```bash
npm install
```

3. Install Playwright browsers (if not already installed)
```bash
npx playwright install
```

## Running Tests

### Run all tests
```bash
npm test
```

### Run specific test file
```bash
npm test -- tests/saucedemo-checkout.spec.ts
```

### Run tests on specific browser
```bash
npm test -- tests/saucedemo-checkout.spec.ts --project=chromium
```

Supported browsers:
- chromium
- firefox
- webkit

### Run tests in headed mode (see browser)
The project is configured to run in headed mode by default. The browser window will be visible during test execution.

To run in headless mode, modify `playwright.config.ts` and set `headless: true`.

### View test report
```bash
npx playwright show-report
```

## Test Configuration

### Playwright Configuration (`playwright.config.ts`)

- **Test Directory**: `./tests`
- **Parallel Execution**: Disabled (1 worker)
- **Headless Mode**: Disabled (headed mode enabled)
- **Trace Recording**: Enabled on first retry
- **Reporters**: HTML report

## Test Cases

### Sauce Demo Checkout Flow (`saucedemo-checkout.spec.ts`)

**Test Name**: `SauceDemo Checkout Flow`

**Test Steps**:
1. Navigate to Sauce Demo website
2. Login with credentials:
   - Username: `standard_user`
   - Password: `secret_sauce`
3. Add 3 items to cart:
   - Sauce Labs Backpack
   - Sauce Labs Bike Light
   - Sauce Labs Bolt T-Shirt
4. Navigate to cart
5. Click checkout
6. Fill in user details:
   - First Name: `John`
   - Last Name: `Doe`
   - Zip Code: `12345`
7. Click continue
8. Click finish
9. Verify order completion

**Expected Result**: Order successfully completed with confirmation message

## MCP (Model Context Protocol) Integration

This project utilizes the Playwright MCP server for interactive browser automation:
- Browser navigation and page interactions
- Form filling and element clicking
- Waiting for page elements
- Taking snapshots and console monitoring

## Key Features

✅ End-to-end checkout flow automation
✅ Multi-browser support (Chromium, Firefox, WebKit)
✅ Headed mode for visual debugging
✅ HTML test reports
✅ Trace recording for failed tests
✅ Single worker execution for sequential testing

## Development

### Add new tests
Create a new `.spec.ts` file in the `tests/` directory following Playwright conventions.

### Modify configuration
Edit `playwright.config.ts` to adjust:
- Browser settings
- Worker count
- Headed/headless mode
- Trace options
- Timeouts

## Troubleshooting

### Tests timing out
- Increase timeout in `playwright.config.ts` under `use: { timeout: ... }`

### Browser not opening in headed mode
- Ensure `headless: false` is set in `playwright.config.ts`

### Dependency issues
```bash
npm install
npx playwright install
```

## CI/CD Integration

The configuration includes CI/CD support:
- Parallel workers disabled on CI
- Retries enabled on CI
- Headless mode automatic on CI

Set `CI=true` environment variable when running on CI/CD pipelines.

## License

ISC

## Author

Your Name / Your Organization

---

**Last Updated**: 2026-06-24
