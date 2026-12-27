# Spec

This project is one page, so this file also covers the tech stack, the design and the architecture.

## Words

| Word | Meaning |
|---|---|
| Arihna | The salah app. This repo holds only its website |
| Salah | The prayer. Never call it a "task" or a "habit" |
| Beta | The early test version of the app. Android only, and it starts in January 2027 |

The facts about the beta come from the beta form itself.

## Page, from top to bottom

1. **Header:** mark, name, and links to three sections.
2. **The arch:** the Arabic name, "Salah as rest, not a task.", one line on what the app is, and "Join the beta".
3. **The name:** the saying behind it.
4. **Privacy:** no ads, no account, no tracking, nothing leaves your phone.
5. **Beta:** what a tester needs, and "Join the beta" again.
6. **Open source and Instagram.**

Missing until we have the files: the screenshots section, between "The name" and "Privacy".

## Design

- The arch is the one bold element: a doorway you enter the page through. Everything else stays quiet.
- One movement on load: the gold line rises to its point, then the star appears. It is off for people who ask for reduced motion.
- The star keeps clear space from the Arabic word, so nobody reads it as a vowel mark.
- All colors and fonts are set once, at the top of `src/style.css`.

## Tech stack

- **Static HTML and CSS, built with Vite.** The page has nothing to calculate or load, so it needs no framework and no JavaScript.
- **Fonts from our own site.** Loading them from Google would tell Google about every visitor.
- **Vercel hosting,** on the free plan. `vercel.json` sets a policy that blocks scripts and every outside request.
