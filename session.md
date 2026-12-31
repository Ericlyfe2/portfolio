# Session notes: Eric Asante portfolio

This file records what is understood about the project and everything done to it.
Newest log entries go at the bottom of [Activity log](#activity-log).

Do not put passwords, keys or other secret values in this file.

---

## 1. Email credentials exposed in git history

- `portfolio/client/.env` and `portfolio/server/.env` were committed to git. They are removed from `main` as of pull request 1 but remain in history.
- The GitHub repository `Ericlyfe2/portfolio` is **public**.
- Both files contain `SMTP_USER` and `SMTP_PASS`. The values were not printed or copied. Their shape (a 16-character password, not a placeholder) suggests a real Gmail app password. It was not tested.

**Consequence:** anyone can read the old values. They could only be used while that password was active.

**Fix, in order:**
1. Revoke the app password in the Google account and create a new one if still needed. This is the step that actually closes the hole.
2. Add a `.gitignore` and stop tracking both `.env` files.
3. Optionally purge them from git history (rewrites history and needs a force push). This does not replace step 1.

Status: Step 1 done: Eric reported on 2026-12-03 that the app password is revoked (not independently verified). Step 2 done: `main` no longer tracks the files (pull request 1, merged). Step 3 not done, so the old values remain in history.

After the removal is committed, pulling it into another clone will delete that clone's `.env` files, so keep a copy there.

---

## 2. What the project is

A one-page personal portfolio for Eric Asante (Software Engineering & Cybersecurity, KNUST, Accra).

- Repository: `https://github.com/Ericlyfe2/portfolio` (branch `main`)
- Live URL listed on GitHub: `https://portfolio-ten-jade-55.vercel.app`
- Two apps: a React front end and a small Express server.

### Folder layout

```
portfolio/                    repo root
├── session.md                this file
├── CLAUDE.md                 tells future sessions to keep this file updated
├── .opencode/skills/         project notes for the OpenCode tool
├── .playwright-mcp/          browser test logs (ignored)
├── ui-audit/                 3 screenshots from a UI check (ignored)
└── portfolio/
    ├── package.json          root scripts
    ├── client/               Vite + React site
    │   ├── index.html
    │   ├── src/
    │   │   ├── main.jsx, App.jsx, index.css
    │   │   ├── components/
    │   │   ├── lib/ (sectionTop.js, motion.js)
    │   │   └── context/ThemeContext.jsx
    │   ├── public/           favicon.svg and 4 .webp images
    │   ├── dist/             build output (committed to git)
    │   └── vite / tailwind / postcss / vercel / shadcn config
    └── server/index.js       Express contact API
```

### Commands (run inside `portfolio/`)

| Command | Does |
|---|---|
| `npm run install:all` | installs client and server dependencies |
| `npm run dev` | client on 5173 and server on 4000 together |
| `npm run client` / `npm run server` | one of the two |
| `npm run build` | builds the client into `client/dist` |

---

## 3. How the front end works

### Tech

React 18 (JSX, no TypeScript), Vite 8, Tailwind CSS 3, framer-motion, `motion` (used by TrueFocus), lucide-react icons.

### Startup flow

`index.html` → `main.jsx` (StrictMode) → `App.jsx`, which wraps everything in `ThemeProvider` and renders:

`ParticleCanvas` (background) → `Navbar` → `Kiln` → `Hero` → `About` → `Skills` → `Experience` → `Education` → `EventGallery` → `Activities` → `Contact` → `Footer`

There is no router. Navigation is smooth scrolling to section ids.

### Kiln intro

`components/Kiln.jsx`: the first screen. A drawn brick kiln; scrolling (320vh of track, pinned) zooms through its mouth into a fire scene with three pots for GlobalBridge, Noventra Technologies and Crescendo (its own copy of those facts). "Skip intro" jumps to the hero. Not rendered for reduced motion. Because it sits above the hero, the hero parallax is measured from the hero's own top and its entrance plays when it comes into view.

### Scroll and 3D animations

`components/ScrollFX.jsx`:
- `ScrollProgress`: gradient progress bar along the top.
- `ScrollScene`: each section from `About` to `Contact` swings in as a 3D panel from alternating sides and reverses when scrolling back up.
- `ScrollBand`: two bands of oversized words that slide in opposite directions and roll over in 3D, with two tumbling cubes. Their words are set in `App.jsx`.

`components/ThreeD.jsx`:
- `Card3D`: headings and cards flip up out of the page as they scroll into view. Used in every section after the hero.
- `Tilt`: leans toward the mouse with a glare. Mouse only; off on the contact form.
- `Cube`: CSS wireframe cube (styles at the end of `index.css`).

`Hero`: 3D flip-in text, a floating photo that tilts with the mouse and has a label in front of it, cubes (1024px and wider), and scroll parallax with a 3D turn (1024px and wider).

Smoothness: scroll-linked motion uses the soft spring in `lib/motion.js` and changes only transform and opacity. Do not put `transition-all` on an element that framer-motion moves; the two fight and stutter.

All of this is switched off when the visitor's system asks for reduced motion.

To find a section's position, use `lib/sectionTop.js`, not `offsetTop` or the section's own rectangle: the animated wrapper distorts those.

### Active components

| Component | Section id | What it shows |
|---|---|---|
| `Navbar` | | Fixed header, highlights the current section, theme toggle, full-screen mobile menu with an animated backdrop (`MenuBackdrop.jsx`: CSS orbs, 3D grid floor, rings, beam, sparks, cubes). Do not animate height to or from `auto` there: framer-motion then resets the scroll and cancels the jump to a section |
| `Hero` | `hero` | Name, typewriter line (5 phrases), buttons (Experience, Contact, WhatsApp), 4 stats, graduation photo with a label |
| `About` | `about` | `ProfileTerminal` (a terminal panel that types out background, builds and languages, with a Contact button), summary, skill chips |
| `Skills` | `skills` | Animated `TrueFocus` heading, top skills, 4 skill cards, languages (English, French, Twi) |
| `Experience` | `experience` | Timeline: KNUST Academic Board head (2025/26), VRA intern (Oct to Dec 2025), GRA intern (2024) |
| `Education` | `education` | BSc Computer Science, KNUST, Sep 2022 to Sep 2026, completed |
| `EventGallery` | `gallery` | 3 photos: robotics challenge beside the heading, community event, DevFest Accra |
| `Activities` | `activities` | 8 cards: certifications, award, GlobalBridge, Noventra Technologies, Crescendo, leadership roles |
| `Contact` | `contact` | Phone, WhatsApp, email, LinkedIn, GitHub, and a message form |
| `Footer` | | Logo, copyright, social links |
| `ParticleCanvas` | | 2D canvas of drifting linked dots that react to the mouse |

Helpers: `Icon` (maps old Font Awesome names to lucide icons; unknown names render nothing), `ThemeToggle`, `TrueFocus`, and the animation pieces described above.

**Content is hard-coded** in arrays at the top of each section file. To change text, edit the matching component. `ProfileTerminal` keeps its own copy of some facts, so update it too. A new icon name must also be added to `Icon.jsx`.

### Theme and styling

- Light is the default. Light mode is the `.light` class on `<html>`, set in `index.html` itself.
- A theme is saved only when the visitor uses the toggle, in `localStorage` under `theme-choice` (the old `theme` key is ignored). An inline script in `index.html` applies a saved dark choice before the first paint.
- Switching uses the View Transitions API (circular wipe), skipped for reduced motion or unsupported browsers.
- Colours are CSS variables (RGB channels) in `index.css`, exposed as Tailwind colours in `tailwind.config.js`.
- Fonts: Space Grotesk and JetBrains Mono from Google Fonts.
- Shared classes: `section-pad`, `glass`, `gradient-text`, `grid-bg`, `eyebrow`, `radial-glow`.

### Unused code

None among source files: everything under `client/src` is reachable from `main.jsx`. On 2026-12-03, 24 unused components, 3 CSS files, `HyperSpeedPresets.js`, 2 hooks and the packages `@react-three/drei`, `@react-three/fiber`, `axios`, `gsap`, `ogl`, `react-scroll` and `three` were removed. They can be recovered from git history.

---

## 4. How the contact form and server work

**The live form does not use the server.** `Contact.jsx` posts directly to `https://api.staticforms.dev/submit` with an access key in a hidden field (visible to anyone by design of this kind of form) and redirects back to the Vercel URL `#contact`.

`server/index.js` (Express, port 4000):
- `GET /api/health` returns `{ ok: true }`.
- `POST /api/contact` requires `name`, `email`, `message`. Sends mail with nodemailer if SMTP variables are set, otherwise logs to the console.
- Vite proxies `/api` to it in development, but no front-end code calls it.

Server weaknesses, relevant only if it is ever deployed:
- User input is inserted into the email HTML without escaping.
- No rate limiting.
- CORS is fixed to `http://localhost:5173`.
- `.env` defines `CLIENT_ORIGIN`, `CONTACT_TO`, `SMTP_PORT`, `SMTP_SECURE`, which the code ignores.

---

## 5. Current state of the repository (2026-12-03)

- `origin/main` is at merge commit `09f12a26` (pull requests 1 to 13 merged).
- `node_modules` is no longer tracked. Run `npm run install:all` after cloning.
- `client/dist` is still committed and was rebuilt.
- No tests, linter or README.

---

## 6. Open issues

| Priority | Issue |
|---|---|
| Medium | `npm audit` reports vulnerabilities in client packages (see the activity log). Not fixed |
| Low | Revoked SMTP credentials still in git history (section 1) |
| Low | `client/dist` is still tracked |
| Low | In light mode the green WhatsApp button text looks faint |
| Low | Server weaknesses (section 4) |
| Low | At about 800px wide the navbar logo runs into the first link |
| Note | `.opencode/skills/portfolio/SKILL.md` is outdated (mentions removed components and packages) |
| Note | The Contact section lists different numbers for Phone and WhatsApp. Confirm this is intended |

---

## 7. What was and was not checked

- Live site animations (2026-12-04): checked on Vercel in the built-in browser, see the log. Not checked on a real phone, other browsers, Cloudflare, or for frame rate on the live site.
- Scroll animations (2026-12-03): checked in a local preview at 1280x800 and phone width, see the log. Not checked on a real phone or in other browsers.
- Checked in a local browser: gallery captions and contact links in light mode, the education card, page text for the new dates, no console errors.
- Not checked: mobile layout, form delivery, external links, the production site.

---

## Activity log

### 2026-12-03, session 1
- Request: read and understand the project, create `session.md`, and record all work in it.
- Explored the repository, git status and history, and read the files listed in section 7.
- Ran `git fetch origin` and confirmed repository visibility with `gh repo view`.
- Checked the `.env` files by variable name and value shape only.
- Test build written to a temporary folder outside the repository, so `client/dist` was not touched.
- Viewed one old screenshot, `ui-audit/desktop-final.png`.
- Created `session.md` (this file) and `CLAUDE.md`.
- No existing project files changed. Nothing committed or pushed.

### 2026-12-03, session 1 (continued)
- Approved: add `.gitignore` and stop tracking the `.env` files.
- Created root `.gitignore` (`.env`, `.env.*` except `.env.example`, `node_modules/`).
- Ran `git rm --cached` on `portfolio/client/.env` and `portfolio/server/.env`.
- Verified: both files still on disk, now ignored; removal is staged; `.env.example` still tracked.
- Nothing committed or pushed.

### 2026-12-03, session 1 (commit)
- Request: commit the working tree changes.
- Created branch `redesign-and-env-cleanup` from `main` and committed the redesign (`client` source, `public`, `dist`), the `.env` removal, `.gitignore`, `CLAUDE.md` and `session.md`.
- Left out: tracked `node_modules` changes, `.opencode/`, `.playwright-mcp/`, `ui-audit/`.
- Not pushed, not merged into `main`.
- Before pushing: this file describes the exposed credentials and the repo is public, so revoke the password first.
### 2026-12-03, session 1 (push)
- Eric reported the app password revoked and asked to push.
- Pushing `redesign-and-env-cleanup` to `origin`, including this log entry. No pull request opened, nothing merged into `main`.

### 2026-12-03, session 1 (pull request)
- Request: open a pull request from `redesign-and-env-cleanup` into `main`, ready for review.
- Committed this log entry, pushed, and opened the pull request. Not merged.
- `node_modules` changes and the local tool folders stay uncommitted.

### 2026-12-03, session 1 (Auto-fix)
- Turned on Auto-fix for pull request 1 at Eric's request.
- Status at that time: 3 checks passing, none failing or pending, mergeable. Not merged.
- This entry is not committed yet, to avoid restarting the checks for a log line.

### Auto-fix event: deployment comments on pull request 1
- Two bot comments (Vercel and Cloudflare Pages) reported deployment status. Neither asked for a change.
- No code changes, replies or pushes. Preview sites not opened.
- Cloudflare Pages preview: https://redesign-and-env-cleanup.portfolio-hqq.pages.dev
- This entry is not committed yet.

### Merge of pull request 1
- Eric asked to merge. All 3 checks were passing and it was mergeable.
- Merged with a merge commit (`45f6af3c`) on 2026-12-03. The branch was not deleted.
- Verified: `origin/main` no longer tracks either `.env` file; both are still on disk here.
- Caution: do not run `git checkout main` while local `main` is old. It would overwrite the local `.env` files, and the following pull would delete them. Run `git fetch origin main:main` first.
- Production site not checked in a browser. These latest log entries are not committed.

### 2026-12-03, session 1 (cleanup and fixes)
- Request: commit and push `session.md`, and fix the unsaved redesign, repo clutter, unused code, dates and light mode.
- Created branch `cleanup-and-fixes` from `origin/main`; committed and pushed the pending notes.
- Redesign: already committed and merged through pull request 1, so nothing to do.
- Stopped tracking `node_modules` (files kept on disk).
- Removed unused source files and 7 packages (list in section 3).
- Dates, confirmed by Eric: degree completed; VRA internship ended December 2025; Academic Board head and course representative roles ended. Updated `Education`, `Experience`, `Activities`, `About`, `Hero` and `index.html`.
- Light mode: gallery captions are now light on the dark overlay; the GitHub contact icon follows the theme colour.
- Added `.playwright-mcp/` and `ui-audit/` to `.gitignore`. Rebuilt `client/dist`.
- Used a temporary `.claude/launch.json` for the local preview, then removed it.
- Verified: fresh clone of the branch, `npm ci` and `npm run build` pass without committed `node_modules`.
- `npm audit`: 4 high in production dependencies (includes `vite`), 25 total (9 moderate, 14 high, 2 critical). Not fixed.
- Pushed `cleanup-and-fixes`. No pull request opened for it, not merged.

### 2026-12-03, session 1 (cleanup pull request)
- Request: open a pull request from `cleanup-and-fixes` into `main`, ready for review. Not merged.
- `.opencode/` stays untracked.

### 2026-12-03, session 1 (Auto-fix on pull request 2)
- Turned on Auto-fix at Eric's request.
- Status at that time: 2 checks passing, 1 pending, none failing, mergeable. Not merged.
- This entry is not committed yet, to avoid restarting the checks.

### Auto-fix event: deployment comments on pull request 2
- Two bot comments (Vercel and Cloudflare Pages) were deployment notices. No change requested; no code changes, replies or pushes.
- Cloudflare reported a successful build of commit `a342772`. Preview: https://cleanup-and-fixes.portfolio-hqq.pages.dev (not opened).
- This entry is not committed yet.

### 2026-12-03, session 1 (merge of pull request 2)
- Eric asked to merge. All 3 checks passed on `5c7620c2` and it was mergeable.
- Merged with merge commit `409a2b00`. The branch was not deleted.
- Verified: `origin/main` tracks no `node_modules` or `.env` files; local `.env` files are still on disk.
- Before `git checkout main`, run `git fetch origin main:main`, or the old local branch will overwrite the local `.env` files.
- Production site not checked in a browser. Log entries since the pull request was opened are not committed.

### 2026-12-03, session 1 (commit notes)
- Request: commit and push `session.md`.
- Committed it on `cleanup-and-fixes` and pushed. `main` was not changed.

### 2026-12-03, session 1 (notes pull request)
- Request: open a pull request from `cleanup-and-fixes` into `main`, ready for review. Not merged.
- Found local `main` already updated to `409a2b00` and checked out; both local `.env` files are present, so the earlier `git checkout main` caution no longer applies.
- Vercel and Cloudflare Pages had reported success for merge `409a2b00`. Live site not opened.
- Switched back to `cleanup-and-fixes` to commit this entry.

### 2026-12-03, session 1 (merge request for pull request 3)
- Eric approved merging once checks pass.
- Not merged yet: Vercel checks passed, Cloudflare Pages was still building.
- This entry is not committed, to avoid restarting the checks.

### 2026-12-03, session 1 (merge of pull request 3)
- All checks passed on `61af0a96`; merged into `main` as `fb6767ac`.
- Local `main` was not updated. This entry and the previous one are not committed.

### 2026-12-03, session 1 (photo in hero)
- Request: put the graduation photo in the empty space of the hero section.
- Edited `Hero.jsx`: framed photo to the right of the text on wide screens, below it on narrow ones. The scroll hint is now hidden on narrow screens so it does not collide with the photo.
- The supplied picture is the same shot as the existing `public/profile.webp`, so that file is reused. It now appears in both the hero and the About card.
- Verified: build to a temporary folder passed; local preview checked at 1280x800 and phone width (phone check was before the scroll hint change). No console errors.
- Not committed or pushed. `client/dist` not rebuilt.

### 2026-12-03, session 1 (commit and push all)
- Request: commit and push everything.
- Rebuilt `client/dist`. Committed the hero photo change, the rebuilt output, these notes and `.opencode/` (previously untracked) on `cleanup-and-fixes`, and pushed. `main` was not changed.

### 2026-12-03, session 1 (photo pull request)
- Request: open a pull request from `cleanup-and-fixes` into `main`, ready for review. Not merged.
- Committed this entry and pushed first.

### 2026-12-03, session 1 (merge of pull request 4)
- Eric approved merging. All 3 checks passed on `30efd290`; merged into `main` as `bbbd1068`.
- Live site not checked. This entry is not committed.

### 2026-12-03, session 1 (robotics photo in gallery)
- Request: add a photo of Eric and a friend at a robotics competition held with Telecel, beside the gallery heading.
- Added `public/gallery-robotics-challenge.webp` and a `featured` card beside the heading in `EventGallery.jsx` (below the heading on narrow screens). Caption: Robotics for Good Youth Challenge, in collaboration with Telecel, 16 May 2026 (name and date read from the banner in the photo).
- Verified: build to a temporary folder passed; local preview at 1280x800 and phone width.
- Noticed: at about 800px wide the navbar logo runs into the first link. Not changed.
- Not committed or pushed. `client/dist` not rebuilt.

### 2026-12-03, session 1 (commit robotics photo)
- Request: commit the working tree changes.
- Rebuilt `client/dist` and committed it with the gallery change, the new photo and these notes on `cleanup-and-fixes`. Not pushed.

### 2026-12-03, session 1 (push robotics photo)
- Eric asked to push. Committed this entry and pushed `cleanup-and-fixes`. No pull request opened, `main` not changed.

### 2026-12-03, session 1 (robotics photo pull request)
- Request: open a pull request from `cleanup-and-fixes` into `main`, ready for review. Not merged.
- Committed this entry and pushed first.

### 2026-12-03, session 1 (merge of pull request 5)
- Eric approved merging. All 3 checks passed on `ebf0a6ee`; merged into `main` as `40f62cc7`.
- Vercel and Cloudflare Pages reported success for the merge. Live site not opened.
- Updated sections 3, 5 and 6 of this file. These edits are not committed; local `main` was not updated.

### 2026-12-03, session 1 (scroll animations)
- Request: add massive visible animations when scrolling.
- Added `components/ScrollFX.jsx` and `lib/sectionTop.js`; edited `App.jsx`, `Navbar.jsx`, `About.jsx` and `Hero.jsx` (details in section 3).
- Hero parallax is limited to screens 1024px and wider: on a phone it pushed the stats and photo away while they were being read.
- Verified: build to a temporary folder passed; in the local preview at 1280x800: progress bar, word bands, section fly-in, hero parallax, navigation to Skills, Gallery and Contact, and the last section fully settled at the page bottom. At 375px: no horizontal overflow, section fly-in, mobile menu navigation to Experience. No console errors on a fresh load.
- Used a temporary `.claude/launch.json` for the preview, then removed it.
- Not committed or pushed. `client/dist` not rebuilt, so the live site is unchanged.

### 2026-12-03, session 1 (commit request, stopped)
- Eric asked to commit the working tree, then stopped the command while it was running and asked for more animation instead.
- The stopped command had rebuilt `client/dist`; that build output was restored to the last commit. Nothing was committed.

### 2026-12-03, session 1 (3D animations)
- Request: add more animation, make it 3D and very smooth.
- Added `components/ThreeD.jsx` and `lib/motion.js`; rewrote `ScrollFX.jsx`; edited `Hero`, `About`, `Skills`, `Experience`, `Education`, `EventGallery`, `Activities`, `Contact` and `index.css` (details in section 3). No new packages.
- Verified: build to a temporary folder passed. Local preview at 1280x800: hero, section and card entrances, mouse tilt on a card, navigation to Skills, Experience and Education with cards settled, contact cards settled at the page bottom, no horizontal overflow, no console errors. A 12-second automated scroll of the whole page on this computer had a median frame time of 16.7 ms and 99th percentile 33.4 ms. At 375px: no horizontal overflow, contact cards settled, no console errors.
- The small hero cube was moved after the screenshots; the build was rerun, the position was not re-viewed.
- Not checked: real phone, other browsers, reduced-motion mode.
- Used a temporary `.claude/launch.json`, then removed it.
- Not committed or pushed. `client/dist` not rebuilt, so the live site is unchanged.

### 2026-12-03, session 1 (commit animations)
- Request: commit the working tree changes.
- Rebuilt `client/dist` and committed it with the scroll and 3D animation source and these notes on `cleanup-and-fixes`. Not pushed, so the live site is unchanged.

### 2026-12-03, session 1 (push animations)
- Eric asked to push. Committed this entry and pushed `cleanup-and-fixes` (animation commit `8eeadc2a`). No pull request opened, `main` not changed.

### 2026-12-03, session 1 (animation pull request)
- Request: open a pull request from `cleanup-and-fixes` into `main`, ready for review. Not merged.
- Committed this entry and pushed first.

### 2026-12-03, session 1 (Auto-fix on pull request 6)
- Turned on Auto-fix at Eric's request.
- Status at that time: 2 checks passing, none failing or pending, mergeable. Not merged.
- This entry is not committed, to avoid restarting the checks.

### Auto-fix event: deployment comment on pull request 6
- A Vercel bot comment reported deployment status. It asked for no change; no code changes, replies or pushes.
- This entry is not committed.

### Auto-fix event: Cloudflare comment on pull request 6
- Cloudflare Pages reported a successful deployment of commit `40600f5`. No change requested; no code changes, replies or pushes.
- Branch preview: https://cleanup-and-fixes.portfolio-hqq.pages.dev (not opened).
- This entry is not committed.

### 2026-12-03, session 1 (merge of pull request 6)
- Eric asked to merge. All 3 checks passed on `40600f50` and it was mergeable.
- Merged into `main` with merge commit `437679b1`. The branch was not deleted; local `main` was not updated.
- Verified: `origin/main` has the same files as the merged branch head. Live site not opened.
- This entry and the Auto-fix entries were committed afterwards (next entry).

### 2026-12-03, session 1 (commit notes after pull request 6)
- Request: commit and push `session.md`.
- Committed it on `cleanup-and-fixes` and pushed. `main` was not changed.

### 2026-12-03, session 1 (second notes pull request)
- Request: open a pull request from `cleanup-and-fixes` into `main`, ready for review. Not merged.
- Committed this entry and pushed first.

### 2026-12-03, session 1 (Auto-fix on pull request 7)
- Turned on Auto-fix at Eric's request.
- Status at that time: 2 checks passing, 1 pending, none failing, mergeable. Not merged.
- This entry is not committed, to avoid restarting the checks.

### Auto-fix event: deployment comments on pull request 7
- Two bot comments (Vercel and Cloudflare Pages) were deployment notices. No change requested; no code changes, replies or pushes.
- Cloudflare reported a successful deployment of commit `08668f2`. Preview sites not opened.
- This entry is not committed.

### 2026-12-03, session 1 (merge of pull request 7)
- Eric asked to merge. All 3 checks passed on `801c631b` and it was mergeable.
- Merged into `main` with merge commit `387f2579`. The branch was not deleted; local `main` was not updated.
- Verified: `origin/main` has the same files as the merged branch head. Vercel and Cloudflare Pages report success for the earlier animation merge `437679b1`. Live site not opened.
- These latest entries are not committed.

### 2026-12-04, session 1 (live site animation check)
- Request: open the live site and check the animations. Read-only; no source changes.
- https://portfolio-ten-jade-55.vercel.app serves `index-6x_zpnKL.js`, the build with the 3D animations.
- Desktop (1280x800): hero cubes and label, word bands, hero parallax, a section mid swing-in, tilt on the About card, and navigation to About, Skills, Experience, Education, Gallery, Highlights and Contact all landed and settled. No broken images, no horizontal overflow.
- Phone width (375px): no horizontal overflow, contact cards settled, mobile menu navigation to Experience landed. No console errors.
- The browser pane often rendered very slowly, so frame rate on the live site was not measured and some readings needed long waits.
- Noticed: the hero label is hard to read in dark mode; the About card name overlays the face. Not changed.
- This entry and the pull request 7 merge entries are not committed.

### 2026-12-04, session 1 (hero label contrast)
- Request: fix the hard-to-read hero label.
- `Hero.jsx`: the "KNUST · Computer Science" label now has a near-solid background, a cyan border and the main text colour.
- Verified: build to a temporary folder passed (rerun after the final change); in the local preview the computed text-to-background contrast is 17.1:1 in both themes (the background is 90% opaque, so the photo shifts this slightly).
- Used a temporary `.claude/launch.json`, then removed it.
- Not committed or pushed. `client/dist` not rebuilt, so the live site still shows the old label.

### 2026-12-04, session 1 (commit label fix)
- Request: commit the working tree changes.
- Rebuilt `client/dist` and committed it with the hero label fix and these notes, including the earlier uncommitted entries, on `cleanup-and-fixes`. Not pushed.

### 2026-12-04, session 1 (push label fix)
- Eric asked to push. Committed this entry and pushed `cleanup-and-fixes` (label fix `19d78099`). No pull request opened, `main` not changed.

### 2026-12-04, session 1 (label fix pull request)
- Request: open a pull request from `cleanup-and-fixes` into `main`, ready for review. Not merged.
- Committed this entry and pushed first.

### 2026-12-04, session 1 (Auto-fix on pull request 8)
- Turned on Auto-fix at Eric's request.
- Status at that time: 2 checks passing, 1 pending, none failing, mergeable. Not merged.
- This entry is not committed, to avoid restarting the checks.

### Auto-fix event: deployment comments on pull request 8
- Two bot comments (Vercel and Cloudflare Pages) were deployment notices. No change requested; no code changes, replies or pushes.
- Cloudflare reported a successful deployment of commit `7410b79`. Preview sites not opened.
- This entry is not committed.

### 2026-12-04, session 1 (merge of pull request 8)
- Eric asked to merge. All 3 checks passed on `7410b79f` and it was mergeable.
- Merged into `main` with merge commit `613a348c`. The branch was not deleted; local `main` was not updated.
- Verified: `origin/main` has the same files as the merged branch head. Live site not re-opened.
- These latest entries are not committed.

### 2026-12-04, session 1 (About card replaced)
- Request: remove the photo card in the About section and put something else there that shows knowledge of Eric.
- Added `components/ProfileTerminal.jsx`; edited `About.jsx`; deleted `ProfileCard.jsx` and `ProfileCard.css` (recoverable from git history). `public/profile.webp` is still used by the hero.
- The terminal's facts are taken from the other sections.
- Verified: build to a temporary folder passed; local preview at 1280x800 in dark and light mode: all lines appear. The Contact button scrolled to Contact. At 375px in dark mode: no overflow, no console errors. A small change afterwards to keep labels beside their values was not viewed at phone width.
- Used a temporary `.claude/launch.json`, then removed it.
- Fixed this file: the 3D animation update on 2026-12-03 had accidentally cut the "Active components", "Theme and styling" and "Unused code" parts of section 3, and that cut reached `main`. They are restored.
- Not committed or pushed. `client/dist` not rebuilt, so the live site is unchanged.

### 2026-12-04, session 1 (commit About panel)
- Request: commit the working tree changes.
- Rebuilt `client/dist` and committed it with the terminal panel, the removal of the old profile card and these notes, including the restored section 3 and earlier uncommitted entries, on `cleanup-and-fixes`. Not pushed.

### 2026-12-04, session 1 (push About panel)
- Eric asked to push. Committed this entry and pushed `cleanup-and-fixes` (About panel commit `39d365a3`). No pull request opened, `main` not changed.

### 2026-12-04, session 1 (About panel pull request)
- Request: open a pull request from `cleanup-and-fixes` into `main`, ready for review. Not merged.
- Committed this entry and pushed first.

### 2026-12-04, session 1 (Auto-fix on pull request 9)
- Turned on Auto-fix at Eric's request.
- Status at that time: 1 check passing, 1 pending, none failing, mergeable. Not merged.
- This entry is not committed, to avoid restarting the checks.

### 2026-12-04, session 1 (Vercel comment on pull request 9)
- Auto-fix reported one new comment on pull request 9: the Vercel bot deployment notice. It asks for no change.
- No code change, reply, commit or push. This entry is uncommitted so the checks do not restart.

### 2026-12-04, session 1 (merge pull request 9)
- Request: merge pull request 9.
- Before merging: mergeable and clean; Cloudflare Pages, Vercel and Vercel Preview Comments checks passed.
- Merged with a merge commit `539d2936`. After fetching, `origin/main` and the branch head `2b851fcd` have no file differences.
- Updated the `origin/main` line in section 5. Vercel reported the deployment of the merge commit complete, and the live site then served bundle `index-DZH0HTCl.js` (same name as the committed one) containing the terminal panel text. The panel was not viewed in a browser on the live site. The branch was kept; local `main` was not updated. These notes are uncommitted.

### 2026-12-04, session 1 (mobile menu fix and animated backdrop)
- Request (with a screenshot of the mobile menu): clicking a link such as Skills should go to that section; add massive visible animations to the menu background.
- Reproduced on the live site at 375x812: after tapping Skills the page stayed at the top. Cause: the menu closing from height `auto` made framer-motion call `window.scrollTo` to restore the old position, which cancelled the smooth scroll. My earlier note that mobile menu navigation worked was wrong for the current site.
- Changed `Navbar.jsx` (full-screen menu that opens with a circular reveal, large numbered links that flip in, no height animation), added `MenuBackdrop.jsx`, appended menu styles to `index.css` (movement off for reduced motion).
- Verified on the local dev server at 375x812: About, Skills, Experience, Education, Highlights and Contact landed 71px from the top (the intended offset); Gallery landed within 18px of it, cause not confirmed. Menu viewed in dark and light, no console errors, no horizontal overflow, build to a temporary folder passed. Not tested on a real phone; frame rate not measured; reduced motion not viewed.
- Used a temporary `.claude/launch.json` (dev server took port 5174), then removed it.
- Not committed or pushed. `client/dist` not rebuilt, so the live site still has the bug.

### 2026-12-04, session 1 (link preview image)
- Request: make the graduation photo with its "KNUST · Computer Science" label appear whenever the live site link is sent to someone.
- The site had no `og:image` tag. Added `portfolio/client/public/og-image.jpg` (1200x630, about 81 KB: the portrait with the label, centred on a blurred copy; rendered from `profile.webp` with headless Edge) and Open Graph and Twitter card tags in `portfolio/client/index.html`, using the full live address.
- Verified: image viewed; build to a temporary folder passed and contains the tags and image. Not testable in a chat app until deployed. Apps that already previewed the link may show a cached version for a while.
- If the site address changes, update the addresses in `index.html`.
- Not committed or pushed. `client/dist` not rebuilt, so the live site is unchanged.

### 2026-12-04, session 1 (commit menu fix and link preview)
- Request: commit the working tree changes.
- Rebuilt `client/dist` and committed it with the mobile menu fix and animated backdrop, the link preview image and tags, and these notes (including the uncommitted pull request 9 entries) on `cleanup-and-fixes`. Not pushed, so the live site is unchanged.

### 2026-12-04, session 1 (push menu fix and link preview)
- Request: push the commit.
- Pushed `cleanup-and-fixes` with commit `b1120cd5` and this note. No pull request or merge, so the live site is unchanged.

### 2026-12-04, session 1 (menu fix pull request)
- Request: create a pull request for `cleanup-and-fixes` into `main`.
- No open pull request existed for the branch. Committed this note, pushed, and opened one. Not merged, so the live site is unchanged.

### 2026-12-04, session 1 (Auto-fix on pull request 10)
- Request: turn on Auto-fix.
- Opened pull request 10 (https://github.com/Ericlyfe2/portfolio/pull/10) and turned on Auto-fix for it. When read after opening: 2 checks passing, 1 pending, none failing. Not merged.
- This entry is uncommitted so the checks do not restart.

### 2026-12-04, session 1 (deployment comments on pull request 10)
- Auto-fix reported two new comments on pull request 10: the Vercel and Cloudflare Pages deployment notices. Neither asks for a change.
- No code change, reply, commit or push. This entry is uncommitted so the checks do not restart.

### 2026-12-04, session 1 (merge pull request 10)
- Request: merge pull request 10.
- Before merging: mergeable and clean; Cloudflare Pages, Vercel and Vercel Preview Comments checks passed.
- Merged with a merge commit `f312f516`. After fetching, `origin/main` and the branch head `54a3e1d8` have no file differences.
- Updated the `origin/main` line in section 5. The branch was kept; local `main` was not updated. These notes are uncommitted.
- Live check after the Vercel production deployment finished: `/og-image.jpg` returns 200 (81353 bytes), the page has the `og:image` tag, and at 375x812 tapping Skills in the menu closed it and scrolled to Skills (53px from the top, 18px above the intended 71), with no console errors. A real phone and a real chat app preview were not tested.

### 2026-12-04, session 1 (commit and push session notes)
- Request: commit and push `session.md`.
- Committed the uncommitted entries (Auto-fix, deployment comments and merge of pull request 10) with this one and pushed `cleanup-and-fixes`. Only `session.md` changed. No pull request opened, so these notes are not on `main` yet.

### 2026-12-04, session 1 (light theme first)
- Request: visitors should see the light theme first, then choose light or dark.
- Changed `context/ThemeContext.jsx` (default light; saves only on toggle, under `theme-choice`; updates the browser theme colour) and `client/index.html` (`class="light"`, light theme colour, inline script for a saved dark choice). The old `theme` key was written on every visit, so it is ignored: all past visitors see light once, including anyone who had picked dark.
- Verified on the local dev server: with the old `theme=dark` key the page opened light; toggling to dark survived a reload; toggling back saved light; hero viewed in light at 1280x800; build to a temporary folder passed. Console showed "Transition was aborted ... Document hidden" errors from toggling while the preview pane was hidden. Other sections were not re-viewed; the first-paint behaviour was not timed.
- Used a temporary `.claude/launch.json`, then removed it.
- Not committed or pushed. `client/dist` not rebuilt, so the live site is unchanged.

### 2026-12-04, session 1 (commit light theme)
- Request: commit the working tree changes.
- Rebuilt `client/dist` and committed it with the light-theme-first source changes and these notes on `cleanup-and-fixes`. Not pushed, so the live site is unchanged.

### 2026-12-04, session 1 (push light theme)
- Request: push the commit.
- Pushed `cleanup-and-fixes` with commit `b6ab34d5` and this note. No pull request or merge, so the live site is unchanged.

### 2026-12-04, session 1 (light theme pull request)
- Request: create a pull request for `cleanup-and-fixes` into `main`.
- No open pull request existed for the branch. Committed this note, pushed, and opened one. Not merged, so the live site is unchanged.

### 2026-12-04, session 1 (Auto-fix on pull request 11)
- Request: turn on Auto-fix.
- Opened pull request 11 (https://github.com/Ericlyfe2/portfolio/pull/11) and turned on Auto-fix for it. When read after opening: 1 check passing, 2 pending, none failing. Not merged.
- This entry is uncommitted so the checks do not restart.

### 2026-12-04, session 1 (deployment comments on pull request 11)
- Auto-fix reported two new comments on pull request 11: the Vercel and Cloudflare Pages deployment notices. Neither asks for a change.
- No code change, reply, commit or push. This entry is uncommitted so the checks do not restart.

### 2026-12-04, session 1 (merge pull request 11)
- Request: merge pull request 11.
- Before merging: mergeable and clean; Cloudflare Pages, Vercel and Vercel Preview Comments checks passed.
- Merged with a merge commit `2fa5727d`. After fetching, `origin/main` and the branch head `e08fb2f9` have no file differences.
- Live check: the site served bundle `index-Cz7ItkYz.js` and opened in light in a browser pane that still held the old `theme=dark` key. The toggle and a real phone were not tested on the live site.
- Updated the `origin/main` line in section 5. The branch was kept; local `main` was not updated. These notes are uncommitted.

### 2026-12-22, session 2 (project read-through)
- Request: read the project. Read-only apart from this entry.
- Read the notes, the client source (config, components, styles), the server and package files. Lock files, `.opencode/` and images were not opened.
- `git fetch origin`: `cleanup-and-fixes` has no commits that `origin/main` lacks.
- Noticed: `bg-cyan/8` (`Skills.jsx`) and `border-cyan/12` (`EventGallery.jsx`) are not steps in Tailwind 3's opacity scale, and the built CSS has neither rule (the neighbouring `/10` and `/15` rules are there). Not changed.
- App not run; live site not opened. Nothing committed or pushed.

### 2026-12-22, session 2 (fix two style classes)
- Request: fix the styles found in the read-through.
- `Skills.jsx`: `bg-cyan/8` to `bg-cyan/[0.08]`. `EventGallery.jsx`: `border-cyan/12` to `border-cyan/[0.12]`. A search of `client/src` colour classes found no other opacity values off the multiples of 5.
- Verified: the first test build showed neither rule, because the edits had dropped the space after each class. Restored the spaces; a second build to a temporary folder passed and its CSS contains both rules. Not viewed in a browser.
- Not committed or pushed. `client/dist` not rebuilt, so the live site is unchanged.

### 2026-12-22, session 2 (kiln intro)
- Request: a landing page for the portfolio where scrolling moves into the kiln. Interpreted as an intro scene in front of the existing hero.
- Added `components/Kiln.jsx`; edited `App.jsx`, `Hero.jsx` and `index.css`. No new packages.
- Verified on the local dev server at 1024x768 and 375x812: kiln, zoom, fire scene and hero; "Skip intro" (at 375px) lands on the hero; no console errors; no horizontal overflow at 375px; build to a temporary folder passed.
- Not checked: dark mode, reduced motion, a real phone, frame rate.
- Used a temporary `.claude/launch.json`, then removed it.
- Not committed or pushed. `client/dist` not rebuilt, so the live site is unchanged.

### 2026-12-22, session 2 (commit style fix and kiln intro)
- Request: commit the working tree changes.
- Rebuilt `client/dist`. Committed the style fix on its own, then the kiln intro with the rebuilt output and these notes, on `cleanup-and-fixes`. Not pushed, so the live site is unchanged.

### 2026-12-22, session 2 (push kiln intro)
- Request: push the branch.
- Pushed `cleanup-and-fixes` with commits `307986be`, `b1a6a1be` and this note. No pull request or merge, so the live site is unchanged.

### 2026-12-22, session 2 (kiln intro pull request)
- Request: create a pull request from `cleanup-and-fixes` into `main`, ready for review.
- No open pull request existed for the branch. Committed this note, pushed, and opened one. Not merged, so the live site is unchanged.

### 2026-12-22, session 2 (Auto-fix on pull request 12)
- Request: turn on Auto-fix.
- Turned it on for https://github.com/Ericlyfe2/portfolio/pull/12. When read after opening: 1 check passing, 2 pending, none failing, mergeable. Not merged.
- This entry is uncommitted so the checks do not restart.

### 2026-12-22, session 2 (deployment comments on pull request 12)
- Auto-fix reported two new comments: the Vercel and Cloudflare Pages deployment notices, both reporting success. Neither asks for a change.
- No code change, reply, commit or push. This entry is uncommitted so the checks do not restart.

### 2026-12-22, session 2 (merge pull request 12)
- Request: merge pull request 12.
- Before merging: mergeable and clean; Cloudflare Pages, Vercel and Vercel Preview Comments checks passed on `675a68aa`.
- Merged with a merge commit `ef90782e`. After fetching, `origin/main` and the branch head have no file differences. The branch was kept; local `main` was not updated.
- Live check: the Vercel status on the merge commit was success, and the live site served bundle `index-BeY46CkK.js` containing the kiln intro text. The intro was not viewed in a browser on the live site, or on a real phone.
- Updated the `origin/main` line in section 5. These notes are uncommitted.

### 2026-12-22, session 2 (commit and push session notes)
- Request: commit and push `session.md`.
- Committed the uncommitted entries (Auto-fix, deployment comments and merge of pull request 12) with this one and pushed `cleanup-and-fixes`. Only `session.md` changed. No pull request opened, so these notes are not on `main` yet.

### 2026-12-22, session 2 (session notes pull request)
- Request: create a pull request.
- No open pull request existed for `cleanup-and-fixes`. Committed this note, pushed, and opened one into `main` for the notes. Not merged.

### 2026-12-31, session 2 (Auto-fix on pull request 13)
- Request: turn on Auto-fix.
- Turned it on for https://github.com/Ericlyfe2/portfolio/pull/13. At that time: 3 checks passing, none failing or pending, mergeable. Not merged.
- This entry is uncommitted so the checks do not restart.

### 2026-12-31, session 2 (deployment comments on pull request 13)
- Auto-fix reported two new comments: the Vercel and Cloudflare Pages deployment notices, both reporting success. Neither asks for a change.
- No code change, reply, commit or push. This entry is uncommitted so the checks do not restart.

### 2026-12-31, session 2 (merge pull request 13)
- Request: merge pull request 13.
- Before merging: clean, 3 checks passed on `25674fee`.
- Merged with a merge commit `09f12a26`. `origin/main` has the same committed files as the branch head. The branch was kept; local `main` was not updated.
- Only `session.md` changed, so the live site was not re-checked.
- Updated the `origin/main` line in section 5. These notes are uncommitted.

### 2026-12-31, session 2 (commit and push session notes)
- Request: commit and push `session.md`.
- Committed the uncommitted entries (Auto-fix, deployment comments and merge of pull request 13) with this one and pushed `cleanup-and-fixes`. Only `session.md` changed. No pull request opened, so these notes are not on `main` yet.

### 2026-12-31, session 2 (second session notes pull request)
- Request: create a pull request.
- No open pull request existed for `cleanup-and-fixes`. Committed this note, pushed, and opened one into `main` for the notes. Not merged.
