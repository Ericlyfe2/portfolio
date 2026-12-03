---
name: Eric's Portfolio
description: Work on Eric Asante's personal portfolio site - a Vite + React client (Tailwind, shadcn/ui, framer-motion/GSAP, react-three-fiber) plus an Express contact API. Use when adding or editing sections, components, animations, 3D scenes, styling, the contact form/email, running the dev servers, or building/deploying this repo.
compatibility: opencode
---

# Eric's Portfolio

Personal portfolio website, split into two apps in one repository:

- `portfolio/client` - Vite + React 18 (**JSX, not TypeScript**) + Tailwind 3 +
  shadcn/ui + framer-motion/motion + GSAP + `@react-three/fiber`. Deployed to Vercel.
- `portfolio/server` - Express contact-form API (nodemailer).
- `portfolio/package.json` - root scripts that orchestrate both.

Everything below is relative to the repository root.

## Run and build

```sh
npm run install:all   # installs client + server dependencies
npm run dev           # runs client (5173) and server (4000) together via concurrently
npm run build         # builds the CLIENT only -> client/dist
npm run client        # client dev server alone
npm run server        # server alone
```

## Client conventions

- Plain **JSX** (no TS): `client/components.json` sets `tsx: false`. Do not add `.tsx` files.
- Import alias `@/` maps to `client/src` (see `client/jsconfig.json`).
- Styling is **Tailwind** (neutral base, CSS variables) - global styles in
  `client/src/index.css`, theme in `client/tailwind.config.js`. Avoid inline styles/CSS files
  unless a component already ships one (e.g. `DotField.css`, `ElectricBorder.css`).
- **shadcn/ui**: add primitives with `npx shadcn@latest add <name>`; they land in
  `client/src/components/ui`. Aliases are configured in `client/components.json`.
- Animated/visual **effects come from react-bits** (registry `@react-bits` in `components.json`)
  and live in `client/src/components` (Aurora, BlurText, ClickSpark, DecryptedText, Galaxy,
  GridDistortion, Hyperspeed, LiquidChrome, Magnet, Particles, SpotlightCard, TextType,
  TiltedCard, TrueFocus, Waves, ...). Reuse these instead of writing new effect code.
- Page **sections are one component each** - Hero, About, Skills, Experience, Education,
  Activities, EventGallery, Contact - plus Navbar and Footer, composed in `client/src/App.jsx`.
  Add a new section by creating the component and wiring it into `App.jsx`.
- Animation stack: `motion`/`framer-motion`, GSAP, and `react-scroll`; scroll reveal via
  `client/src/hooks/useScrollReveal.js`.
- 3D: `three`, `@react-three/fiber`, `@react-three/drei`, `ogl` (`Hero`, `Hero3DObject`, `Scene3D`).
- Icons: `lucide-react`.

## Server and the contact form

- `server/index.js` exposes `GET /api/health` and `POST /api/contact`
  (requires `name`, `email`, `message`).
- If `SMTP_USER` and `SMTP_PASS` are set it sends mail via nodemailer; otherwise it just
  logs the submission (dev mode) and still returns success.
- Environment (`server/.env.example`): `PORT` (default 4000), `SMTP_HOST`
  (default `smtp.gmail.com`), `SMTP_USER`, `SMTP_PASS`.
- The client calls `/api/*`; in development Vite proxies that to `http://localhost:4000`
  (see `client/vite.config.js`). The client also uses `axios` for requests.

## Gotchas

- **CORS is hardcoded** to `http://localhost:5173` in `server/index.js`. Before the contact
  form works in production, update the `cors({ origin: ... })` value to the deployed client
  origin (or make it configurable via env).
- `npm run build` builds **only the client**. The server is deployed separately and starts
  with `node index.js`.
- The 3D and effect components are heavyweight; prefer `React.lazy`/code-splitting when adding
  more so the initial bundle stays reasonable.
- There is no README or `AGENTS.md` in this repo - this skill is the source of project
  conventions.

## Before finishing

- Run `npm run build --prefix client` to catch broken imports and build errors.
- For visual/UI changes, verify in a browser (the parent agent has Playwright available).
