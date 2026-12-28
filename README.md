<div align="center">

# Fieldwork QA

### A real-feeling storefront. A thoughtfully tested experience.

Playwright + TypeScript end-to-end testing, a responsive demo shop, and CI-powered reports — all in one portfolio-ready project.

[![Playwright QA](https://github.com/PrathamGautam/playwright-qa-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/PrathamGautam/playwright-qa-portfolio/actions/workflows/ci.yml)
[![Deploy demo storefront](https://github.com/PrathamGautam/playwright-qa-portfolio/actions/workflows/pages.yml/badge.svg)](https://github.com/PrathamGautam/playwright-qa-portfolio/actions/workflows/pages.yml)

**[Run the storefront locally](#run-it-locally) · [Explore the test suite](tests/storefront.spec.ts)**

</div>

---

## The project

Fieldwork is a responsive, sample e-commerce storefront built to show practical QA skills beyond a collection of isolated scripts. The test suite exercises meaningful customer journeys against an application you can run locally or visit online.

### What is covered

| Area | Scenarios |
| --- | --- |
| Product discovery | Collection rendering, product search, no-results state |
| Sorting | Price ascending and descending, with stable product expectations |
| Shopping bag | Add items, quantity and subtotal updates, remove items, empty state |
| Checkout | Required-field validation, successful order, order confirmation |
| Responsive UI | Mobile viewport overflow and collection rendering |
| Failure evidence | Trace, screenshot, video, and HTML report artifacts |

Tests run on **desktop Chromium** and **mobile Chromium** (Pixel 7 profile). The suite uses accessible roles and labels, user-visible outcomes, and deterministic local data.

## Run it locally

**Requirements:** Node.js 20+ and npm.

```bash
git clone https://github.com/PrathamGautam/playwright-qa-portfolio.git
cd playwright-qa-portfolio
npm install
npx playwright install chromium
npm test
```

Playwright starts the demo storefront automatically, runs the test suite in both browser projects, and writes a shareable HTML report to `playwright-report/`.

Useful commands:

```bash
npm run test:headed  # Watch the tests run in a browser
npm run test:ui      # Explore tests with Playwright UI mode
npm run report       # Open the most recent HTML report
npm run dev          # Run the storefront at http://127.0.0.1:5173
```

## CI and deployment

- **Playwright QA** runs on pushes, pull requests, and manual dispatch. HTML reports are uploaded after every run; screenshots, traces, and videos are retained when a run fails.
- **Deploy demo storefront** publishes the static app in `app/` to GitHub Pages whenever app files change.
- To publish the live demo, open this repository's **Settings → Pages**, set the source to **GitHub Actions**, then run **Deploy demo storefront** from the Actions tab. GitHub Pages must be enabled by a repository administrator once. The site will then be available at `https://prathamgautam.github.io/playwright-qa-portfolio/`.

## Project map

```text
app/                         Demo storefront (HTML, CSS, JavaScript)
tests/storefront.spec.ts     End-to-end scenarios
playwright.config.ts         Desktop + mobile projects and local web server
.github/workflows/ci.yml     Test, report, and failure-artifact pipeline
.github/workflows/pages.yml  GitHub Pages deployment
```

## QA approach

- Assert behaviors customers rely on: visible results, cart totals, validation, and confirmation.
- Prefer role-, label-, and text-based locators over brittle CSS selectors.
- Keep scenarios independent; each test starts from a clean page and in-memory cart.
- Capture traces on retry, plus screenshots and videos on failure for faster triage.

---

<div align="center">

**Built as a hands-on QA engineering sample** · Playwright · TypeScript · GitHub Actions

</div>
