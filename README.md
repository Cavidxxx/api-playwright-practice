# Playwright Conduit

Automated testing project for the [Conduit](https://conduit.bondaracademy.com) web application using **Playwright** and **TypeScript**.

The project focuses on practicing UI and API testing, authentication, network interception, and working with test data.

## Tech Stack

- **Playwright** — browser automation and API testing
- **TypeScript** — programming language
- **Node.js** — JavaScript runtime
- **dotenv** — environment variable management

## Project Structure

```text
playwright-conduit/
├── playwright/
│   └── .auth/                  # Authentication state (ignored by Git)
├── test-data/
│   └── tags.json               # Test data for route interception
├── tests/
│   ├── auth.setup.ts           # API-based authentication setup
│   ├── cleanup.teardown.ts     # Test data cleanup placeholder
│   ├── smoke.spec.ts           # Smoke test
│   └── work-with-apis.spec.ts  # UI and API tests
├── .env.example                # Environment variable template
├── .gitignore
├── global-setup.ts
├── global-teardown.ts
├── package.json
├── package-lock.json
├── playwright.config.ts
└── tsconfig.json
```

## Testing Features

### UI Testing
- Application loading and basic UI verification
- Locators and web element interactions
- Assertions using Playwright's auto-waiting mechanism

### API Testing
- Sending HTTP requests using Playwright's APIRequestContext
- API-based user authentication
- Creating and deleting articles through API requests
- Verifying API response status codes

### Network Interception and Mocking
- Intercepting application network requests with `page.route()`
- Mocking API responses using test data
- Modifying article data returned by the API
- Verifying mocked content in the UI

### Test Configuration
- Playwright projects and project dependencies
- Authentication state management
- Global setup and teardown
- HTML test reporting
- Single-worker execution

## Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)

## Installation

Clone the repository:

```bash
git clone https://github.com/Cavidxxx/api-playwright-practice.git
cd api-playwright-practice
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Environment Configuration

Create a `.env` file in the project root based on `.env.example`:

```bash
cp .env.example .env
```

Configure your test credentials:

```dotenv
BASE_URL=https://conduit.bondaracademy.com
TEST_USER_EMAIL=your_email
TEST_USER_PASSWORD=your_password
```

The `.env` file and authentication state are excluded from version control.

## Running Tests

Run API tests:

```bash
npm run test:api
```

Run the Smoke test:

```bash
npm run test:smoke
```

Run all tests:

```bash
npm run test
```

## Test Reports

Playwright uses the HTML reporter.

After test execution, open the report with:

```bash
npx playwright show-report
```

## Acknowledgements

This project was developed as part of my learning process while following **Artem Bondar's Playwright course**.

The project includes practical exercises and implementations based on the course material.