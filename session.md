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
├── .opencode/skills/         project notes for the OpenCode tool (untracked)
├── .playwright-mcp/          browser test logs (ignored)
├── ui-audit/                 3 screenshots from a UI check (ignored)
└── portfolio/
    ├── package.json          root scripts
    ├── client/               Vite + React site
    │   ├── index.html
    │   ├── src/
    │   │   ├── main.jsx, App.jsx, index.css
    │   │   ├── components/
    │   │   └── context/ThemeContext.jsx
    │   ├── public/           favicon.svg and 3 .webp images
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

`ParticleCanvas` (background) → `Navbar` → `Hero` → `About` → `Skills` → `Experience` → `Education` → `EventGallery` → `Activities` → `Contact` → `Footer`

There is no router. Navigation is smooth scrolling to section ids.

### Active components

| Component | Section id | What it shows |
|---|---|---|
| `Navbar` | | Fixed header, highlights the current section, mobile menu, theme toggle |
| `Hero` | `hero` | Name, typewriter line (5 phrases), buttons (Experience, Contact, WhatsApp), 4 stats |
| `About` | `about` | `ProfileCard` with photo, summary, skill chips |
| `Skills` | `skills` | Animated `TrueFocus` heading, top skills, 4 skill cards, languages (English, French, Twi) |
| `Experience` | `experience` | Timeline: KNUST Academic Board head (2025/26), VRA intern (Oct to Dec 2025), GRA intern (2024) |
| `Education` | `education` | BSc Computer Science, KNUST, Sep 2022 to Sep 2026, completed |
| `EventGallery` | `gallery` | 2 photos (community event, DevFest Accra) |
| `Activities` | `activities` | 8 cards: certifications, award, GlobalBridge, Noventra Technologies, Crescendo, leadership roles |
| `Contact` | `contact` | Phone, WhatsApp, email, LinkedIn, GitHub, and a message form |
| `Footer` | | Logo, copyright, social links |
| `ParticleCanvas` | | 2D canvas of drifting linked dots that react to the mouse |

Helpers: `Icon` (maps old Font Awesome names to lucide icons; unknown names render nothing), `ThemeToggle`, `ProfileCard` (tilt and glow turned off in `About`), `TrueFocus`.

**Content is hard-coded** in arrays at the top of each section file. To change text, edit the matching component. A new icon name must also be added to `Icon.jsx`.

### Theme and styling

- Dark is the default. Light mode adds the `.light` class on `<html>`.
- The choice is saved in `localStorage` under `theme`.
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

- `origin/main` is at merge commit `409a2b00`: the redesign (pull request 1) and the cleanup (pull request 2) are both merged. The local `main` branch has since been updated to match.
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
| Low | `About` passes no `iconUrl` or `grainUrl` to `ProfileCard`, so placeholder strings end up in CSS |
| Low | Saved light theme is applied after React loads, so a dark flash is likely |
| Low | Server weaknesses (section 4) |
| Note | `.opencode/skills/portfolio/SKILL.md` is outdated (mentions removed components and packages) |
| Note | The Contact section lists different numbers for Phone and WhatsApp. Confirm this is intended |

---

## 7. What was and was not checked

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
