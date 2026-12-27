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

- **No cookies and no analytics.** The app promises no tracking, so its website keeps the same promise. A test checks that the page never contacts another site while you read it.
- **The email field has no server behind it.** It opens the Google beta form with the address already filled in, so we never store it here.
- **One small script moves the page.** It only turns scrolling and the mouse into numbers, and the CSS does the rest. Without it, or with reduced motion turned on, the page is a normal still page.
- **Fonts are served from our own site,** so no font company learns who visits.
- **No framework.** A single page does not need one.

## How AI was used

Claude Code wrote the page, the tests and the docs from the brief in `docs/brief.md`, following the rules in `CLAUDE.md`.
