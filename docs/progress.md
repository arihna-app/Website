# Progress

## Where to resume from

The site is live at https://arihna.vercel.app. Next is Step 19, the fixes. All of them wait for something from outside.

The developer reviews every change on localhost first. Push, merge and deploy only after they say so.

1. **App screenshots:** the app's repo is not visible to this GitHub account. Once the files arrive, put one on the phone in the beta section and show the rest in their own section.
2. **Official logo:** `public/mark.svg`, and the `emblem-arch` and `star` shapes in `index.html`, are stand ins drawn from the brief. Replace them, then remake `public/share.png`.
3. **Link to the app's repo:** add it to the footer once the repo is public.
4. **Automatic deployment:** Vercel can't connect to `arihna-app/Website` until an owner of the `arihna-app` organization installs the Vercel app on GitHub. After that, run `vercel git connect https://github.com/arihna-app/Website.git`. Until then, deploy with `vercel deploy --prod`. The Vercel project is connected to no repo now. The old link to `Ahmar004/arihna` is gone, so a push there no longer changes the live site.

## Status by step

| Step | Status |
|---|---|
| 1 to 5, docs | Done in short form. The developer asked for speed and let Claude fill in the blanks |
| 6, no_pay | ON, chosen by Claude. Nothing in the project costs money |
| 7, custom domain | NO. We use arihna.vercel.app |
| 8 to 14, stack, design, architecture | Done in short form, all in `docs/spec.md` and `docs/UIinspiration.md` |
| 15, foundation | Done, except the connection between Vercel and GitHub |
| 16, build | Done |
| 17, hardening | Done with automatic tests at phone and desktop sizes |
| 18 and 20, deployment and live test | Done on 2026-12-28 |
| 19, fixes | Waiting, see above |
| 21, README | Done |

## Log

### 2026-12-28, Steps 1 to 18, 20 and 21

- Built the one page site. The developer then asked for the dark Norton Genie look, the Karma mouse grid, sideways scrolling and animations, so the page was redesigned around the arch.
- The facts about the beta (Android only, January, Gmail address) come from the beta form itself.
- `CLAUDE.md` still names `docs/tech-stack.md`, `docs/design.md` and `docs/architecture.md`. For this small site, `docs/spec.md` covers all three.
- After reviewing on localhost, the developer asked for these changes: the winding road in the privacy section (from their own site, Jev's Playground), the prayer room picture that slides in beside the saying, the header that stays on top and blurs what passes under it, and the white footer with the big outlined name.
- The reference pictures in `docs/` are not in the repo, because they show other companies' work. They are only on the developer's computer.
- If the local dev server shows an old style after several quick edits, save the file once more. The built site is not affected.
- The Arabic name at the top now draws itself like the footer name, then fills with gold. The build adds `blocking="render"` to the script (see `vite.config.js`), so the solid word doesn't flash first. Firefox may ignore that setting, so on a slow connection a short flash is possible there.
- The developer wants everything on `main`, with no other branches. The merged branches were removed.
