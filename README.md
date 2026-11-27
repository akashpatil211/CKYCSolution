# CKYC Solution Automation

Playwright automation for CKYC workflows.

## Setup

1. Install dependencies with `npm ci`.
2. Install the browser with `npx playwright install chromium`.
3. Copy `.env.example` to `.env` and set `CKYC_EMAIL` and `CKYC_PASSWORD` to an authorized QA account.
4. Place the required Excel test workbooks in `testdata/`. Workbooks are excluded from Git because they may contain personal data; use approved, anonymized test records.
5. Run the configured tests with `npm test`.

The Playwright configuration currently targets `Create_Individual`. To run a different spec, use `npx playwright test path/to/spec.js`.
