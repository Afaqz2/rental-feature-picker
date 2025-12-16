## Quick orientation

- This repository is an end-to-end test suite built on Playwright (@playwright/test). Tests live in `e2e/specs` and use a Page Object Model: `e2e/pages` (page classes), `e2e/elements` (locator maps), and `e2e/data` (JSON-like test data such as `logins` and `profiles`).
- The Playwright config is `playwright.config.js`. Key settings: `testDir: './e2e/specs'`, `reporter: 'html'`, and `trace: 'on-first-retry'`.

## Big picture (how components fit)

- Tests: `e2e/specs/*.js` — they import page classes (e.g. `LocalsPage`, `Homepage`) and data objects (e.g. `logins`, `profiles`). Example: `e2e/specs/signup.spec.js` uses `new LocalsPage(page)` and calls methods like `signup()`, `login()`, `fillBusinessInfo()`.
- Pages: `e2e/pages/*.page.js` — export classes that accept `page` in the constructor and expose actions (goto, login, fillX, saveProgress). Follow existing signatures (constructor(page), async methods returning Promises).
- Elements: `e2e/elements/*.elements.js` — export element maps/constants used by pages.
- Data: `e2e/data/*.js` — exports objects used by tests (for example `logins`, `profiles`). Keep data-driven flows aligned with how tests call fields (see `signup` and `fillAmenityDetails` usages).
- URLs: `urls.js` centralizes environment URLs — tests/page objects import `Urls`.

## Commands and developer workflows (concrete)

- Install deps and browsers

```bash
npm install
npx playwright install
```

- Run the full test suite (uses Playwright config):

```bash
npx playwright test
```

- Run a single spec (example):

```bash
npx playwright test e2e/specs/signup.spec.js
```

- Run tests in chromium, headed mode:

```bash
npx playwright test -p chromium --headed
```

- Show the HTML report (the repo contains a `playwright-report/` folder):

```bash
npx playwright show-report playwright-report
```

## Project-specific conventions & patterns (do not change without checking tests)

- Page object pattern: class files in `e2e/pages` follow this shape:

  - constructor receives Playwright `page`;
  - methods are `async` and are called directly from tests (e.g., `await localsPage.login(logins.amenity1)`).

- Element maps in `e2e/elements` are plain exported objects (e.g., `export const homepageElements = { ... }`). Pages should reference these maps rather than hard-coded selectors when present.

- Data objects in `e2e/data` are used directly (for example `profiles.amenity1`); tests expect particular nested shapes (see `signup.spec.js` — fields like `profiles.attraction1.pricing` and `profiles.attraction1.overview` are accessed).

- Tests sometimes rely on sleep/waitForTimeout calls (e.g., `await this.page.waitForTimeout(3000)` in `Homepage.goto()`), and use `console.log` for progress. Many tests have assertions commented out — be cautious when editing tests to avoid introducing failing assertions unexpectedly.

## Reporter, retries, traces

- HTML reporter is configured in `playwright.config.js`. By default failed tests will generate a trace on first retry (`trace: 'on-first-retry'`). Use the Playwright Trace Viewer when debugging retries.

- CI behavior: `forbidOnly`, `retries`, and `workers` are controlled by `process.env.CI` in the config. Keep CI-aware flags when changing config.

## Integration points & external dependencies

- The suite depends on Playwright browsers (install with `npx playwright install`). No other CI/deployment integrations were found in repo files.
- `urls.js` controls the base endpoints used by pages — change there to point tests to different environments (do not hard-code URLs inside pages).

## Examples to follow when editing or adding tests

- Creating a new page class: mirror `e2e/pages/homepage.page.js` — accept `page` in ctor and implement `async goto()` which uses `Urls`.
- Calling pages from specs: follow `e2e/specs/signup.spec.js` — instantiate page objects inside tests and call page methods with `await`.

## Quick troubleshooting notes

- If HTML reports exist but `npx playwright show-report` fails, ensure `playwright-report` path is correct and browsers are installed.
- If tests are flaky, search for `waitForTimeout` usages and prefer explicit waits for elements or network idle where safe.

## Editing the repo

- There are no npm script shortcuts in `package.json`; prefer `npx playwright ...` commands or add repository-level npm scripts if you want shortcuts.

---

If anything above is unclear or you want more examples (e.g., a sample new page class or a small script to add npm scripts), tell me which part to expand and I will iterate.
