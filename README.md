# Arihna website

The website of Arihna (أَرِحْنَا, "give us rest"), a gentle, private and free salah app for Android.

Live at https://arihna.vercel.app

## Run it

You need Node.js 24.

```bash
npm install
npm run dev                       # open the address it prints
npx playwright install chromium   # once, before the first test run
npm test                          # builds the site, then tests it at phone and desktop sizes
npm run lint
```

## Decisions

- **No JavaScript, cookies or analytics.** The app promises no tracking, so its website keeps the same promise. A test checks that the page never contacts another site.
- **Fonts are served from our own site,** so no font company learns who visits.
- **One HTML file and one CSS file.** A single page does not need a framework.

## How AI was used

Claude Code wrote the page, the tests and the docs from the brief in `docs/brief.md`, following the rules in `CLAUDE.md`.
