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
2. **The arch:** the Arabic name, "Salah as rest, not a task.", one line on what the app is, and "Join the beta". The grid lights up around the mouse, and scrolling moves you through the arch.
3. **The name:** the saying, which lights up word by word, and what it means.
4. **Privacy:** no ads, no account, no tracking, nothing leaves your phone. A row of arches that slides sideways as you scroll.
5. **Beta:** a phone that lights up, then "Be first to try Arihna" with an email field. The field opens the Google form with the address filled in.
6. **Open source and Instagram.**

Missing until we have the files: the app screenshots. The phone in the beta section shows only the logo mark until then, never an invented app screen.

## Design

- The arch is the one shape that repeats: the doorway, the row of promises and the logo mark.
- The dark look uses close shades of the brand green, with no glow around gold text.
- The star keeps clear space from the Arabic word, so nobody reads it as a vowel mark.
- All colors and fonts are set once, at the top of `src/style.css`.
- With reduced motion, everything is shown at once and nothing moves.
- If a pinned scene is taller than the screen, `src/motion.js` unpins it, so nothing is ever cut off.

## Tech stack

- **Static HTML and CSS, built with Vite,** with one small script for movement. The page has nothing to calculate or load, so it needs no framework.
- **Fonts from our own site.** Loading them from Google would tell Google about every visitor.
- **Vercel hosting,** on the free plan. `vercel.json` sets a policy that allows only our own files, and lets the email field open Google Forms.

If the Google form is remade, update its address and the field name `entry.1475625274` in `index.html`.
