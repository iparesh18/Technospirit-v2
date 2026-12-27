# TechnoSpirit — AGENTS.md

> Compressed operational context for OpenCode sessions. Detailed history lives in `frontend/PROJECT_MEMORY.md` (treat as source of truth; keep there, do not delete). Cross-session history is in Claude-Mem (project `technospirit`).

## Overview
Static single-page marketing site for TechnoSpirit. No backend, forms, booking, chatbot or dashboard (all removed Dec 27, 2026, recoverable from git at 9bfa713). Contact is WhatsApp, email, phone and address. Redesigned Dec 13, 2026 as an editorial single page: same fonts, black/white/logo-red brand. Copy was rewritten in plain language Dec 27, 2026 and lives in **`frontend/src/content/site.js`** (no em dashes, no slogans).

## Stack
- **frontend/** — React 19 + Vite 8 (**JavaScript, not TS**), Tailwind **v4 CSS-first** (no `tailwind.config.js`; theme via `@theme` in `src/index.css`), shadcn 4 + radix-ui, `gsap` 3.15 + `@gsap/react`, `lenis`, `react-router-dom` 7, `lucide-react`. Self-hosted fonts: `@fontsource-variable/archivo` (never reintroduce Google Fonts links). devDeps: `sharp`, `oxlint`, `shadcn`.

## Commands
- Frontend (run from `frontend/`): dev `npm run dev -- --host 127.0.0.1 --port 5173`; build `npm run build`; lint `npm run lint` (oxlint); preview `npm run preview`.

## Architecture
- `frontend/src/App.jsx` has one layout, `<Shell>`: Lenis + GSAP ticker, Nav, Footer, floating WhatsApp button (`components/site/WhatsApp.jsx`, a plain wa.me link; number in `CONTACT.whatsappHref`).
- Routes: `/` (sections `#about #web-services #ai-solutions #why-us #approach #contact`, components in `components/site/`) and `*` 404. Old `/contact` `/about` `/services` `/why-us` redirect to their sections; `/lab` `/capabilities` redirect to `/`.
- No deploy workflow: the repository holds the code only. The old VPS workflow is in git history.

## Design tokens / rules
- `--color-paper #fff · --color-ink #000` (dark sections paint `#0b0b0c`) `· --color-signal #ee1c25` (the logo's red; large type and graphics) `· --color-signal-ink #c8101a` (small red text) `· --color-mist #e4edf2` (contact section). No full-bleed red, no cream, no filled boxes around text.
- 6px corners on buttons, 10px on pictures. No section numbers, eyebrow labels or mono microcopy on public pages.
- `components/site/ExampleShop.jsx` draws one fictional customer (Tandem Street Cycles) in the hero and Web Services; the AI section shows a call to it. Always caption it as made up.
- Typography: Archivo variable **`wdth 62..125%` axis via `font-stretch`** (NEVER `font-variation-settings`). Headings use sentence-case utilities `ts-h1/ts-h2/ts-h3/ts-lead`; `ts-copy` = body text, `ts-note` = small UI text. Body sets `word-spacing: 0.06em` because Archivo's space is narrow; keep heading tracking at or above -0.025em.
- Zone system: sections declare `data-zone="paper"|"ink"|"signal"`; zone vars include `--cta-fg/--cta-hover/--cta-hover-fg` for `<CtaLink>`. Section padding owned only by `ts-act`, `ts-act-sm`, `ts-act-open`.
- **No fabricated proof** (no fake testimonials/logos/metrics/years). No ScrollTrigger pins at all now; the only scroll-linked tween is the Approach progress rail. Entrances are CSS (`ts-hero-in`/`ts-hero-word` keyframes, `[data-reveal]` + `hooks/useReveal.js`).

## Motion — load-bearing rules (each cost a real bug)
1. Import gsap **only from `lib/gsap.js`**. Cleanup via `useGSAP({scope})`.
2. Never tween `yPercent`/`scaleX` **to** a value whose start is a CSS percentage transform — use `fromTo` or `gsap.set` first.
3. Never put a Tailwind `scale-*`/`translate-*` utility on a GSAP-transformed element (v4 compiles them to standalone properties; the tween silently no-ops).
4. Never tween a `clip-path` string — tween numeric `{w,h,r,o}` and compose in `onUpdate`.
5. Overlay/portal motion = CSS keyframes, not GSAP. Never `setState` on a pointer/scroll frame (write `textContent`/transforms imperatively).
6. In-page scrolling goes through `scrollToSection` (`components/layout/SectionLink.jsx`): pass Lenis a **number** with `offset: 0` (an element target adds scroll-margin + scroll-padding; Lenis applies its default -80 offset to numbers too). `SmoothScroll.scrollTo` calls `lenis.resize()` first — after a route change Lenis' cached limit clamps targets.

## Don't change without a reason
- Nav zone detection (elementsFromPoint + ticker sampling; maps paper/ink/signal).

## Known issues
- Entry chunk ~515 kB (>500 kB Rollup warning).

## Current state
- Dec 27, 2026: redesign and copy rewrite done; backend, chatbot, booking, contact page and dashboard removed.
- Removed in the redesign (all in git history): About/Services/WhyUs/Lab/Capabilities pages, components/{home,about,services,why-us,lab,capabilities}, Cursor, RouteTransition, PageOpener, Aurora/WarpText/Globe and other motion ports, capability/lab/intent media, `ogl`, `scrolly-video`, `ffmpeg-static`, `ffprobe-static`.
- Environment: Windows, no Python, no system ffmpeg. Browser testing = Playwright (not Chrome MCP).

## When asked about a library/framework
Use Context7 MCP (`resolve-library-id` → `query-docs`) before answering docs/API questions.
