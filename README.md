# SauceDemo Playwright Automation Framework

Professional QA automation framework for testing the SauceDemo web application using Playwright with TypeScript.

## 📋 Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Setup Instructions](#setup-instructions)
- [Running Tests](#running-tests)
- [Slack Notifications](#-slack-notifications)
- [Project Architecture](#project-architecture)
- [Test Strategy](#test-strategy)
- [Best Practices](#best-practices)

---

## 🎯 Overview

This is a Playwright + TypeScript automation framework for testing the SauceDemo application.
It follows the Page Object Model (POM) pattern and focuses on maintainability, readability, and scalability of test automation code.


**Target Application:** https://www.saucedemo.com/

---

## 🛠 Tech Stack

- **Playwright** v1.60+ - Cross-browser automation testing framework
- **TypeScript** - Strongly typed JavaScript for reliable code
- **Node.js** - JavaScript runtime environment
- **npm** - Package manager

**Supported Browsers:**
- Chromium
- Firefox
- WebKit (Safari)

---

## 📁 Project Structure

```
saucedemo-playwright-project/
│
├── src/
│   ├── pages/                      # Page Object Models
│   │   ├── LoginPage.ts
│   │   ├── ProductsPage.ts
│   │   ├── CartPage.ts
│   │   ├── CheckoutInformationPage.ts
│   │   ├── CheckoutOverviewPage.ts
│   │   └── CheckoutCompletePage.ts
│   │
│   ├── fixtures/
│   │   └── page.fixtures.ts        # Reusable test fixtures
│   │
│   ├── helpers/
│   │   ├── auth.ts                 # Login-related utilities
│   │   ├── productAssertions.ts    # Product-related assertions
│   │   └── textParser.ts           # Price parsing
│   │
│   └── data/
│       └── constants.ts            # Test constants
│       └── users.ts                # Test users and profiles
│
├── tests/
│   ├── login.spec.ts               # Login scenario tests
│   ├── purchase-flow.spec.ts       # Main E2E purchase flow
│   └── cart.spec.ts                # Cart operation tests
│
├── test-results/                   # Test execution results
├── playwright-report/              # HTML test report
│
├── playwright.config.ts            # Playwright configuration
├── package.json                    # Project dependencies & scripts
├── tsconfig.json                   # TypeScript configuration
└── README.md                       # This file
```

---

## 🚀 Setup Instructions

### Prerequisites

- Node.js 14.0 or higher installed
- npm 6.0 or higher
- Git (optional)

### Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd /Users/maiana/Projects/saucedemo-playwright-project
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Install Playwright browsers:**
   ```bash
   npx playwright install
   ```

### Verify Installation

Run a quick test to verify everything is set up correctly:

```bash
npm test -- tests/login.spec.ts --headed
```

---

## 🧪 Running Tests

## Run all tests

```bash
npx playwright test
```

## Run specific file

```bash
npx playwright test tests/login.spec.ts
```

## Run tests in headed mode

```bash
npx playwright test --headed
```

## Debug mode

```bash
npx playwright test --debug
```

## View report

```bash
npx playwright show-report
```

---

## 🚨 Slack Notifications

This project includes automatic Slack notifications for test results.

### Setup

1. **Create a Slack Webhook:**
   - Go to your Slack workspace settings
   - Create an Incoming Webhook for your desired channel
   - Copy the webhook URL

2. **Add the webhook to GitHub Secrets:**
   - Go to your repository → Settings → Secrets and variables → Actions
   - Click "New repository secret"
   - Name: `SLACK_WEBHOOK_URL`
   - Value: Your webhook URL

### When Notifications Are Sent

- **On push to `main`** — tests run and result is sent to Slack
- **On pull requests to `main`** — tests run and result is sent to Slack
- **Nightly schedule** — tests run every day at 8 PM Barcelona time (UTC+2 summer, UTC+1 winter)

### Slack Message Format

**On Success (Local Run):**
```
*Playwright CI run*
Repository: local
Branch: local
Status: ✅ Passed
Tests: 18 total • 18 passed • 0 failed • 0 skipped
All the tests have passed!
```

**On Success (PR/CI Run):**
```
*Playwright CI run*
Repository: Maiana/saucedemo-playwight-project
Branch: 1/merge
Status: ✅ Passed
Tests: 18 total • 18 passed • 0 failed • 0 skipped
Run: https://github.com/Maiana/saucedemo-playwight-project/actions/runs/28780081328
All the tests have passed!
```

**On Failure:**
```
*Playwright CI run*
Repository: your-repo
Branch: main
Status: ❌ Failed
Tests: X total • Y passed • Z failed • 0 skipped
Run: https://github.com/your-repo/actions/runs/xxxxx
Failed tests:
• Test Name (file.spec.ts)
  Error message...
```

### Local Testing

To test Slack notifications locally:

```bash
export SLACK_WEBHOOK_URL="https://hooks.slack.com/services/YOUR/WEBHOOK/URL"
npx playwright test
```

---

## 🏗 Project Architecture


## Page Object Model (POM)

Each page is represented by a class that encapsulates:
- Locators
- User interactions
- Page-specific actions

Tests interact only with page methods, not selectors directly.

## Fixtures

This framework uses Playwright fixtures to provide reusable test context.

They are used to:
- Instantiate Page Objects
- Extend the base Playwright test setup

## User Data

Test users are defined centrally:

```typescript
standard_user: {
  username: 'standard_user',
  password: 'secret_sauce'
},
locked_out_user: {
  username: 'locked_out_user',
  password: 'secret_sauce'
}
```

## Helper Utilities

Helpers are used for reusable business flows that span multiple pages.

Examples:
- Authentication flow (login reuse across tests)
- Text and price parsing utilities

Helpers reduce duplication in test setup and improve readability.

### Test Organization

Tests are structured by user journey rather than page objects:

- login.spec.ts → authentication scenarios
- cart.spec.ts → cart operations (add/remove items)
- purchase-flow.spec.ts → end-to-end checkout flow

This approach improves readability and aligns tests with business flows.

---

## 📊 Test Strategy

Tests are organized around business-critical user journeys rather than individual pages.

Current test coverage includes:

- Login scenarios
- Cart operations
- End-to-end purchase flow

### Test Classification

Tests that validate the application's core functionality are tagged with `@critical`.

These tests are executed on every Pull Request to provide fast feedback and quickly identify regressions in the most important user journeys.

Examples include:

- User authentication
- Adding products to the cart
- Removing products from the cart
- Complete checkout flow

All remaining tests are part of the regression suite and are executed during the nightly pipeline. Since the nightly workflow runs the entire test suite, no additional `@regression` tag is required.
---

## 🌐 Browser Strategy

This framework follows a layered browser strategy to balance execution speed, stability, and browser compatibility.

### Pull Request Pipeline

Every Pull Request executes only the `@critical` suite against:

- Chromium
- Firefox
- WebKit

This provides fast feedback while validating the three major browser rendering engines:

| Browser  | Rendering Engine |
|----------|------------------|
| Chromium | Blink            |
| Firefox  | Gecko            |
| WebKit   | WebKit           |

Google Chrome is intentionally excluded from the Pull Request pipeline because Chromium already validates the Blink rendering engine, keeping execution time lower without significantly reducing coverage.

### Nightly Pipeline

The nightly execution runs the complete regression suite on:

- Chromium
- Google Chrome
- Firefox
- WebKit

Running Chrome in the nightly pipeline provides an additional validation against the official Google Chrome browser used by most end users while maintaining fast feedback during code reviews.

### Why Chromium Instead of Chrome?

Chromium is used as the primary browser because Playwright ships with a managed browser version, ensuring:

- Consistent browser versions across developers and CI
- Stable and reproducible test execution
- Controlled browser upgrades through Playwright releases

Google Chrome is executed separately during the nightly pipeline to validate compatibility with the official browser distribution.

This approach balances reliability, execution time, and real-world browser coverage.

---

## ✅ Best Practices Implemented

- Page Object Model for maintainability
- No direct selectors in tests
- Independent test cases
- Reusable helper methods where needed
- Clear and descriptive test naming

---

## ⚙️ Configuration

Main settings are defined in `playwright.config.ts`, including:
- Base URL
- Browser projects (Chromium, Firefox, WebKit)
- Trace and screenshot settings on failure

---

## 🐛 Debugging

- `npx playwright test --debug` → Debug mode with inspector
- `npx playwright test --headed` → Run with browser visible
- `npx playwright show-report` → View HTML report

---

## 📚 Additional Resources

- [Playwright Documentation](https://playwright.dev)
- [Playwright Best Practices](https://playwright.dev/docs/best-practices)
- [Page Object Model Pattern](https://playwright.dev/docs/pom)
- [SauceDemo Website](https://www.saucedemo.com/)

---

