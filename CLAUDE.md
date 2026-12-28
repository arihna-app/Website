# Arihna: rules for Claude Code

This file holds all the rules, and they apply to every step. `Roadmap.md` holds only the steps. Follow both throughout the project.

Words in square brackets are blanks. Step 1 of `Roadmap.md` fills them in with the developer.

## Start of every session

1. Read "Where to resume from" in `docs/progress.md`, then the step it names in `Roadmap.md`. If `docs/progress.md` doesn't exist yet, start at Step 1 and create it.
2. Ask the developer whether to turn on Efficient_mode (see below).
3. If the step names a skill, start that skill first and say which one is in use.

## What this project is

Arihna is a product that does this: a one page website that introduces Arihna, a gentle, private and free salah tracking app, and invites people to join its beta. It is made for Muslims who want to pray with calm, on an Android phone for now.

What matters most, in this order:
1. Calm: minimal and premium, with lots of space and nothing loud
2. Honest: every word is true, and the site itself tracks nobody
3. Fast and easy to use on any phone

The product serves real users globally and will be publicly available through Vercel. Build it robust: fast, scalable, reliable, easy to use and secure.

## Project settings

The developer decides these. Never change one by yourself.

| Setting | Value | What it means |
|---|---|---|
| Efficient_mode | OFF | Asked again in every session. See "Efficient_mode" below. |
| no_pay | ON | Decided in Step 6. See "no_pay" below. |
| Custom domain | NO | YES or NO. If NO, nothing may depend on owning a domain, such as sending email from our own address. Decided in Step 7. |
| Layout order | Mobile first | Desktop first or mobile first. Decided in Step 10. |

### no_pay

It is OFF unless the developer turns it on. Step 6 asks about it with an open question.

- **OFF:** paid services are allowed, but ask the developer before adding anything that costs money, and say what it costs.
- **ON:** no dependency or service in the project may be paid. Use only free ones, so the developer never has to pay for anything.

### Efficient_mode

It is OFF unless the developer turns it on. Ask before starting any work, and ask again from time to time, for example after each finished slice. The developer checks their usage limit and decides.

- **OFF:** read every file and doc section you need to do the work well. An agent with too little context guesses and makes mistakes.
- **ON:** save tokens without lowering quality. Read only the doc sections the task needs, search the headings before opening a whole file, and don't read a file again if you already have it in context.

## Tech stack

Filled in at Step 9 from `docs/tech-stack.md`, which has the reasons.

- Frontend: one static HTML page with CSS and one small script for movement, built with Vite. Fonts are served from our own site through Fontsource
- Backend: none
- Database: none
- Hosting: Vercel
- External services: none. The page only links to Google Forms and Instagram

Ask the developer before adding any library or service that `docs/tech-stack.md` doesn't name.

## Commands

Filled in at Step 15.

| What | Run in folder | Command |
|---|---|---|
| Install | root | `npm install` |
| Start the app on localhost | root | `npm run dev` |
| Run the tests | root | `npm test` |
| Run the user journey tests | root | `npm test` |
| Check the code style | root | `npm run lint` |
| Build | root | `npm run build` |
| Deploy (only when the developer asks) | root | `vercel deploy --prod` |

## Docs

`CLAUDE.md`, `Roadmap.md` and `README.md` live in the root folder. All other docs live in `docs/`.

| Doc | What it answers |
|---|---|
| `CLAUDE.md` | All the rules |
| `Roadmap.md` | The plan: all the steps, in order |
| `docs/progress.md` | What is done, what remains, and where to resume from |
| `docs/spec.md` | What we build. Once it exists, use it in place of `docs/requirements.md` and the brief |
| `docs/tech-stack.md` | What we build it with, and why |
| `docs/UIinspiration.md` | The design references the developer chose |
| `docs/design.md` | The frontend: screens, flows, colors, fonts and components |
| `docs/architecture.md` | How each feature is built, and the slice plan |
| `docs/api-setup-guide.md` | How to set up every external service |
| `README.md` | What is built and how to run it |

- **Follow the Roadmap in order,** one step at a time, unless the developer asks for several at once.
- **Get approval before editing `Roadmap.md` or `CLAUDE.md`.** Show the exact change first. The one exception is filling in a blank or saving the developer's answer when a step says so.
- **Change the plan in the Roadmap first.** If the plan changes, add or edit the step in `Roadmap.md` after the developer approves, and only then start the work. This way future sessions always see the real plan.
- **Keep the docs in agreement.** When one changes, check the others. If two disagree, stop and ask the developer.
- **Don't invent requirements.** If the docs don't settle something, ask the developer.
- **Suggest new rules.** If you come across a new rule while working on anything that would make the system better or avoid a bug, ask the developer, and add it after approval.

### Saving progress

Work on one Roadmap step per session, because quality drops in long sessions. Save progress in `docs/progress.md` whenever work is done, during long work as well, and always before the session ends. Write it precisely and clearly, so that a new session can read only `Roadmap.md` and `docs/progress.md` and know at once what is done, what remains and where to resume from. Use this structure:

```markdown
# Progress

## Where to resume from
The next step, the exact next task, and anything unfinished or broken.

## Status by step
| Step | Status |
|---|---|

## Log
### [date], Step [number]
What was done, what the developer decided and why, problems found and how they were
solved, and helpful context for the next step.
```

## Asking the developer

- **Ask, don't assume.** Interview the developer about the purpose, taste and goals of the product. Ask at every confusion and every decision, and keep asking until nothing is open.
- **Use the AskUserQuestion tool.** Put the best option first and mark it "(Recommended)". Never leave a question only in plain text.
- **Use simple words and an example.** Avoid technical terms, or explain them. If the developer could read the question and not know what it means, rewrite it.
- **Ask with proper detail and clarity.** Ask questions from the developer with proper detail and clarity, give them context and complete detail when asking about anything, and write the question in a simple and easy to understand way. When asking about a sentence in a file, share the file name, the line number, the complete sentence, and what that part of the file is for. Never quote only a piece of it.
- **Give everything needed to answer.** Say where to look, what to look for, and what each answer will change. Instead of "Is the header okay?", ask "Open localhost, look at the top bar, and tell me if the logo is too big. If yes, I will make it smaller."

## Writing

These rules cover everything: docs, UI text, code, comments and commit messages.

- **No emojis.**
- **No em dashes, en dashes or hyphens in sentences.** Use a comma, a colon, a full stop or a word such as "to".
  - Bad: "Fast - and free". Good: "Fast and free".
  - Avoid words with a hyphen too. Write "live" in place of "real-time".
  - Common words that people always write with a hyphen, such as "sign-in", are fine. If you need any other, ask the developer each time and let them decide.
  - Hyphens are fine where the format needs them: code, commands, file names, links and list bullets.
- **Write clearly.** Use plain words and short sentences. Explain a decision as the problem, the choice, then a small example.
- **Use one name for each thing.** Use the words listed in `docs/spec.md` everywhere, and don't invent other names. If the spec says "Order", never call it a "purchase" in another place.
- **Keep fixed values in one constants file.** For example, the order statuses "paid" and "shipped" are defined once and never typed again across the code.

## Building

- **Keep it simple.** Avoid over engineering and ensure YAGNI ("you aren't gonna need it"): don't build for needs we only imagine. But a simple fix that leaves the problem unsolved is not simpler. When the problem needs more, build what it needs.
- **Write each calculation in one place only.** Every screen uses that same result. If the cart and the checkout each work out a discount, someone will fix one and forget the other, and the customer will see two prices. If there is a server, calculate it there.
- **Keep the code that draws a screen separate from the code that loads data.** A product card only draws the name and price it is given. Another file asks the server for them.
- **Give each external service one file or folder.** All code that talks to the service lives there. It checks every reply before using it and stops waiting after a set time.
- **Share repeated code on the third copy, not before.** Calculations are the exception: they live in one place from the start.
- **Nothing fake.** No dummy data and no fake architecture: everything must really work. When an external service fails, show the error with a Retry option. Tests may use saved real replies from a service, but the product itself never shows them.
- **Times:** calculate and store in UTC, and convert to the user's local time only when showing them. This avoids times that are wrong by an hour.
- **Use current docs, not memory.** Read the current online docs of a library or service before using it.

## Security

- **Keys and secrets stay on the server.** They must never appear in the browser's local storage, where even a small injection by a hacker can steal them. The same goes for session storage, cookies that JavaScript can read, links, logs, or error and analytics tools.
- **Never commit `.env.local`, a password or a key.**
- **The server has the final say.** It checks every input again, asks for a signed in user wherever one is needed, and enforces every usage limit. It also checks that a user may see or change the data they ask for. Hiding a button in the UI is not protection.
- **Show text from users and external services only as plain text, never as HTML.** Otherwise harmful code hidden in a name or a comment could run in someone's browser.
- **If the hosting runs many copies of the server (Vercel does), keep shared data in the database.** Never keep it in the server's memory or in local files, because the other copies can't see it.

## Frontend

Skip this section if the project has no frontend.

- **Quality bar:** https://us.norton.com/products/genie and https://www.karma.business/. The colors and fonts come from the Arihna app. Open it with Claude in Chrome and study it before designing.
- **Layout order:** every project decides whether its frontend is made desktop first or mobile first. Ask the developer with an open question (Step 10). If they are not sure, make one layout that adjusts to any screen size, design it for phones first, then make it equally good on desktop.
- **Reuse the design.** Build screens from the colors, fonts, spacing and components in `docs/design.md` before creating anything new.
- **Every button, link and control must really work.** No links to empty pages, and no text that promises something the product doesn't do.
- **It must feel fast and never look frozen.** The main result appears within 2 seconds, clicks react within 0.1 seconds, and anything slower shows progress.
- **Three situations on every screen:** nothing to show yet, still loading, and something went wrong. Each one tells the user what is happening and what to do next.
- **Keyboard:** in every form and pop up, Enter submits and Esc cancels.
- **Everyone can use it (WCAG 2.1 AA).** Text is easy to read against its background, everything works with the keyboard, inputs have labels, and animations respect the "reduced motion" setting. Never use color alone to say something: add an icon or words.

### Banned visuals

- No italic font.
- No gradient colors in text.
- No rainbow gradients.
- No colors that "explode" or leave yellowish edges.

**What "explode" means:** a bright color on a very dark background seems to glow past its own edges, and a dirty yellow or green rim shows around it. It is worst on large text and large areas. Older monitors make it worse, because they show fewer colors and turn a smooth gradient into visible stripes.

| | Example on a near black page (`#0F1216`) | What the user sees |
|---|---|---|
| Bad | A gradient from bright turquoise `#39C5BB` to warm gold `#ECC56A` | The middle turns a dirty yellow green, stripes appear on older monitors, and the edges glow |
| Bad | A huge turquoise `#39C5BB` word with a gold glow behind it | The letters bloom and get a yellowish rim |
| Good | One calm, deep color such as `#1F6F69`, or a soft gradient between two close shades of it | Clean edges on every screen |

A color can pass a contrast check and still explode, so look at it in the browser.

## Testing and checking

- **Write the test before the code for important logic:** calculations, input checks, limits and server endpoints. For a 10% discount, first write a test that says 100 must become 90, see it fail, then write the code.
- **Test every user journey from start to end,** the way a real user would do it. For example: open the app, sign in, place an order, see the confirmation.
- **Check screens with screenshots** at phone and desktop sizes.
- **Use the Claude in Chrome extension** wherever it helps: to test, debug and verify the work on localhost, or to set up an API or a database.

## Git, helper agents and deployment

- **Commit in small pieces:** one commit per finished part, with a clear sentence as the message, such as "Add password reset by email".
- **Before each commit,** all tests must pass. Then run the `/code-review` skill at low effort and fix what it finds.
- **Work on a separate branch.** It joins the `main` branch through a pull request, only after the automatic checks on GitHub pass.
- **Helper agents:** use Claude Opus 5.6 for the main agent and Claude Sonnet 5.6 for helpers, with at most one helper at a time.
- **Deploy only when the developer asks,** and only to https://arihna.vercel.app.
- **Update `README.md` in the same step** that changes what the product does or how to run it.
- **Update `docs/api-setup-guide.md` in the same step** that adds an API or external service. Write clear, ordered instructions: how to create the account and project, which settings to change, and which placeholders and values go into `.env.local`.

## Known pitfalls

When a problem costs a session a lot of time, propose a one line note for this list, and put the details in `docs/progress.md`.

- **The superpowers skills don't load:** check whether the file `~/.claude/plugins/known_marketplaces.json` is damaged.
- **Two Claude sessions work in the same folder:** commit only your own files with `git commit --only <files>`. A plain commit also takes the files the other session has staged.
- **Google sign-in fails on localhost with "401":** the computer's clock may be a few seconds slow. On Windows, open the date and time settings and press "Sync now".
- **Values sent to `vercel env add` arrive damaged on Windows:** PowerShell changes them. Send them from Git Bash with `printf '%s'`.
