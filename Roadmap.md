# Roadmap: Arihna

This file lists only the steps. All rules are in `CLAUDE.md`, and they apply to every step.

## v1 Steps

### Step 1: Fill in the blanks
Ask me to fill in the placeholders in `Roadmap.md` and `CLAUDE.md`. Use open questions, one by one, for every rule or statement that has a placeholder. Explain in simple words what each one is for. Once I answer, replace it in both files.

If I don't know an answer yet, leave the placeholder as it is and ask again at the step shown in the last column.

| Placeholder | What it means | Ask again at |
|---|---|---|
| [PROJECT_NAME] | The name of the product | Step 2 |
| [WHAT_IT_DOES] | What the product does, in one sentence | Step 2 |
| [WHO_IT_IS_FOR] | The people who will use it | Step 2 |
| [PRIORITY_1], [PRIORITY_2], [PRIORITY_3] | What matters most in this project, in order | Step 2 |
| [BRIEF_FILE] | The file in `docs/` that describes the project. If there is none, Step 2 interviews me instead | Step 2 |
| [MAIN_MODEL], [HELPER_MODEL] | The Claude models for the main agent and the helper agents | Step 16 |
| [HOSTING] | Where the product will run or be published | Step 8 |
| [REFERENCE_PRODUCT] | A well known product whose UI quality we want to match | Step 11 |
| [RESULT_SECONDS] | The longest time, in seconds, that a user should wait for the main result | Step 3 |
| [GITHUB_REPO_URL] | The address of the GitHub repo | Step 15 |
| [DEPLOYMENT_URL] | The address where the product will be live | Step 18 |

Later steps fill in the remaining placeholders: the custom domain (Step 7), the tech stack (Step 9), the layout order (Step 10), the commands (Step 15), the fixes (Step 19) and the first v2 feature (Step 22).

### Step 2: Requirements
Use the `/superpowers:brainstorming` skill to analyze the requirements in `docs/brief.md`, and write all of them in `docs/requirements.md`. First clearly understand each requirement, and only then write it down. Ask questions in case of any confusion or decision. I will review `docs/requirements.md` then.

### Step 3: Spec
Use the `/superpowers:brainstorming` skill to analyze `docs/requirements.md` and create an accurate and precise `docs/spec.md` that saves your deep understanding of this project. It should be detailed enough that we no longer have to look at `docs/requirements.md` or `docs/brief.md` again. Include a short list of the product's main words and what each one means.

### Step 4: Tailor CLAUDE.md
Analyze whether `CLAUDE.md` needs any changes for this project, based on `docs/spec.md` and `Roadmap.md`. Propose what to add because it would be relevant and helpful, and what to change or remove. Ask me open questions during this step, and don't decide or assume anything by yourself. Edit the file only after I approve.

### Step 5: Double check the docs
Double check that `Roadmap.md`, `CLAUDE.md` and `docs/spec.md` are solid for this project.

### Step 6: Ask about the no_pay rule
Ask me, with an open question, whether we need to follow the no_pay rule in `CLAUDE.md`. It is off until I say so. If it is on, no dependency or service is paid, and the project uses only free services so we don't have to pay for anything. Save my answer in the "Project settings" table of `CLAUDE.md`.

### Step 7: Ask about a custom domain
Ask me whether the product needs a custom domain (our own web address, such as `myproduct.com`). Save my answer in the "Project settings" table of `CLAUDE.md`.

### Step 8: Tech stack
Use the `/superpowers:brainstorming` skill to write `docs/tech-stack.md`, based on `docs/spec.md`, `Roadmap.md` and `CLAUDE.md`, and propose a feasible tech stack for this product.
- List the three best options for everything, and precisely explain why you picked or didn't pick each one.
- Cover the complete product: backend, frontend, database, hosting and every API.
- If this is a web app, analyze which rendering strategy we should use (for example SSR, CSR, ISR, SSG or a mix of these), and precisely explain your choice.
- Summarize the tech stack in 4 to 5 lines in one place, where you only name the proposed components. For example: Next.js for frontend and backend, Supabase for the database, and so on.
- Don't make this doc too long.

We have to deploy on Vercel, and we have to ship a secure, scalable, fast and friendly product that Muslims who want to pray with calm, on an Android phone for now love to use, so choose the tech stack accordingly. Follow my answers from Step 6 and Step 7. Don't proceed further until I review the tech stack and approve it.

### Step 9: Update CLAUDE.md and the Roadmap
Once the tech stack is approved, revisit `CLAUDE.md` and `Roadmap.md`, and propose any feasible additions based on `docs/spec.md` and `docs/tech-stack.md`. Fill in the "Tech stack" section of `CLAUDE.md`. Edit both files only after I approve.

### Step 10: Ask about desktop first or mobile first
Skip this step if the project has no frontend. Ask me, with an open question, whether the frontend and its layout shall be made desktop first or mobile first. If I am not sure, use this: make one layout that adjusts to any screen size, design it for phones first, then make it equally good on desktop. Save my answer in the "Project settings" table of `CLAUDE.md`.

### Step 11: Design references
Skip this step if the project has no frontend. Get good references for the frontend design that are tailored to this particular project. Some references, for instance:
1. https://us.norton.com/products/genie
2. https://www.karma.business/
3. https://letsplaywithjev.vercel.app/

These three only show the level of quality to look for. Find references that suit this product and its users, open each one with Claude in Chrome, and show me the best ones with the reason you picked each. After I choose, write what we should take from them (colors, fonts, layout, animation and scroll effects) in `docs/UIinspiration.md`.

### Step 12: Design
Skip this step if the project has no frontend. Use the `/superpowers:brainstorming` skill to write `docs/design.md`, which has all the details of the product's frontend. It covers the frontend only.
- Take really strong inspiration for the UI from `docs/UIinspiration.md`. That file is only for the UI. For the tech stack, follow our own `docs/tech-stack.md`.
- Also use `Roadmap.md`, `CLAUDE.md`, `docs/spec.md` and `docs/tech-stack.md`.
- List all the screens, pop ups, tabs and flows that the product shall have.
- Don't invent requirements by yourself. `docs/design.md` shall be a guide on how to build this product's UI correctly.

### Step 13: Architecture
Use the `/superpowers:brainstorming` skill to write `docs/architecture.md`. It explains how every feature should be built, and it covers both the frontend and the backend. Wherever it needs to talk about the frontend, simply refer to `docs/design.md`. If this step shows that the frontend needs a change, ask me, and then make the change inside `docs/design.md`.

When this file is complete, use the `/superpowers:writing-plans` skill to write an ordered slice plan for building the whole product, based on what the file says. A slice is a small part of the product that works by itself and can be delivered in one short session. Add the slice plan at the beginning of `docs/architecture.md`.

### Step 14: Final check before coding
Use the `/superpowers:brainstorming` skill to analyze `docs/architecture.md`, `docs/design.md`, `docs/spec.md`, `docs/tech-stack.md`, `Roadmap.md` and `CLAUDE.md` again. Validate that we are ready to build a solid product that is secure, scalable, free of bugs, easy to use, strong in its architecture, and has a really good design (inspired by `docs/UIinspiration.md`).

Ask me open questions about any confusion or conflict between the docs. After this step we start writing code, so the plan and design must be solid, with no conflicts, confusion or weaknesses.

### Step 15: Foundation
1. **Prove the riskiest parts first with a small real test:** the hosting setup works, one real call to each main external service works, and the local folder is connected to the GitHub repo (https://github.com/arihna-app/Website). If one fails, stop and ask me before continuing.
2. Create the project's folders and starting code. Set up the database and the external services, with their values in `.env.local`, along with a `.env.example` file that has the names but no secrets.
3. Set up automatic checks on GitHub that run the tests, the code style check and the build on every push and pull request.
4. Fill in the "Commands" table in `CLAUDE.md`.
5. Finish any other foundational work needed, after my approval.

### Step 16: Build
Use the `/superpowers:subagent-driven-development` skill to build the product slice by slice, in the order of the slice plan in `docs/architecture.md`. Follow `docs/architecture.md`, `docs/design.md`, `docs/spec.md`, `docs/tech-stack.md` and `Roadmap.md`.

For every slice: write the tests first (`/superpowers:test-driven-development`), build it, test it, then commit and push it to GitHub before starting the next slice.

Use Claude Opus 5.6 for the main agent and Claude Sonnet 5.6 for the helper agents. Use at most one helper agent at a time to avoid hitting token limits.

### Step 17: Hardening
Use the `/superpowers:systematic-debugging` skill, and tests that go through each user journey from start to end, to test all workflows and functionality. Find and fix bugs across the whole system. Run the product on localhost and use Claude in Chrome to test and verify it.

### Step 18: Deployment
Deploy on Vercel, after I ask for it.
- **URL:** https://arihna.vercel.app
- **GitHub repo:** https://github.com/arihna-app/Website
- **Automatic checks:** the live version is updated only after all the checks on GitHub pass.

### Step 19: Fixes and improvements
Some really important fixes to do after the first deployment:
1. Add the app screenshots, once we have the files
2. Replace the stand in logo mark with the official logo
3. Add the link to the app repo, once it is public

If a second round is needed, add it below as Step 19b.

### Step 20: Testing after deployment
Test the live product using Claude in Chrome.

### Step 21: README
Finish `README.md` in the root folder: what is built, how to run it locally, the trade offs we made (our architectural decisions, briefly, to showcase system design skills), and how AI was used to build it.

<hr>

## v2 Steps

### Step 22: First v2 feature
Replace the beta link with a Google Play link, once the app is released.
