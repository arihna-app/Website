# Spec

This project is one page, so this file also covers the tech stack, the design and the architecture.

## Words

| Word   | Meaning                                                                        |
| ------ | ------------------------------------------------------------------------------ |
| Arihna | The salah tracking app. This repo holds only its website                       |
| Salah  | The prayer. Never call it a "task" or a "habit"                                |
| Beta   | The early test version of the app. Android only, and it starts in January 2027 |

The facts about the beta come from the beta form itself.

## Page, from top to bottom

1. **Header:** mark, name, and links to three sections. It always stays on top, and the page passes under it blurred.
2. **The arch:** the Arabic name, "Salah as rest, not a task.", one line on what the app is, and "Join the beta". The grid lights up around the mouse, and scrolling moves you through the arch.
3. **The name:** the saying and what it means, in a small text on the left, with a large picture of a prayer room on the right. They slide in from both sides, rest, and then scroll away.
4. **Privacy:** no ads, no account, no tracking, nothing leaves your phone. Four stops on a winding dotted road that draws itself as you scroll, under a title that shrinks and stays right under the header.
5. **Beta:** a phone that lights up, then "Be first to try Arihna" with an email field. The field opens the Google form with the address filled in.
6. **Footer:** a white sheet with links to the GitHub organization and Instagram, and "Arihna" in big, thin gold outlines that write themselves each time you reach them. Every link that leaves the site opens in a new tab.

Missing until we have the files: the app screenshots. The phone in the beta section shows only the logo mark until then, never an invented app screen.

## Design

- The arch is the one shape that repeats: the doorway, the phone and the logo mark.
- The Arabic name at the top and the big name in the footer draw their own outlines, each time they come into view. The Arabic one then fills with gold.
- The dark look uses close shades of the brand green, with no glow around gold text.
- All colors and fonts are set once, at the top of `src/style.css`.
- With reduced motion, everything is shown at once and nothing moves.
- If a pinned scene is taller than the screen, `src/motion.js` unpins it, so nothing is ever cut off.

## Tech stack

- **Static HTML and CSS, built with Vite,** with one small script for movement. The page has nothing to calculate or load, so it needs no framework.
- **Fonts from our own site.** Loading them from Google would tell Google about every visitor.
- **Vercel hosting,** on the free plan. `vercel.json` sets a policy that allows only our own files, and lets the email field open Google Forms.

If the Google form is remade, update its address and the field name `entry.1475625274` in `index.html`.
