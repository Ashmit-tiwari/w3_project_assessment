# 3W Social — Frontend

**Clean, Responsive, TaskPlanet-Inspired Mini Social Post Application**

Built for the **3W Full Stack Internship Assignment (Task 1)** · Live on [3w-social-chi.vercel.app](https://3w-social-chi.vercel.app)

[Executive Summary](#2-executive-summary) • [Feature Showcase](#4-feature-showcase) • [System Architecture](#5-complete-system-architecture) • [API Contract](#6-rest-api-contract) • [Design System](#8-design-system-and-theming) • [Local Setup](#10-installation-and-local-setup) • [Verification Suite](#11-testing-and-verification-gates) • [Deployment](#13-vercel-deployment)

---

## Quick Navigation

- [1. Evaluator Access & Demo Mode](#1-evaluator-access--demo-mode)
- [2. Executive Summary](#2-executive-summary)
- [3. Problem-to-Capability Alignment](#3-problem-to-capability-alignment)
- [4. Feature Showcase](#4-feature-showcase)
- [5. Complete System Architecture](#5-complete-system-architecture)
- [6. REST API Contract](#6-rest-api-contract)
- [7. Technology Stack](#7-technology-stack)
- [8. Design System and Theming](#8-design-system-and-theming)
- [9. Project Structure](#9-project-structure)
- [10. Installation and Local Setup](#10-installation-and-local-setup)
- [11. Testing and Verification Gates](#11-testing-and-verification-gates)
- [12. Engineering Trade-offs and Accessibility](#12-engineering-trade-offs-and-accessibility)
- [13. Vercel Deployment](#13-vercel-deployment)
- [14. Roadmap](#14-roadmap)
- [15. Multi-Agent Ownership & Credits](#15-multi-agent-ownership--credits)

---

## 1. Evaluator Access & Demo Mode

| Mode | Configuration | Behaviour |
| --- | --- | --- |
| **Live Production / Connected** | `VITE_USE_MOCKS=false` + `VITE_API_BASE_URL` | Talks directly to the Express + MongoDB Atlas backend with HTTP-only cookie sessions. |
| **Local UI Dev (Mock Mode)** | `VITE_USE_MOCKS=true` (gitignored `frontend/.env` only) | Runs against an isolated in-memory mock service so frontend UI work never blocks on backend availability. |

When running locally with `VITE_USE_MOCKS=true`, the fictional seed account is:

| Role | Email | Password |
| --- | --- | --- |
| Demo Member | `aarav@example.com` | `Password@123` |

> **Honesty Disclosure:** Mock mode never activates silently after a failed production API call. In production builds, `VITE_USE_MOCKS` must remain `false`.

---

## 2. Executive Summary

**3W Social** recreates the dark navy visual character and compact mobile ergonomics of the **TaskPlanet Social Page** as a production-ready web application for desktop, tablet, and mobile viewports (`320px` through `1920px`).

### Assignment Objective Compliance

- **Account Creation:** Simple signup and login with email and password, validated inline via Zod and React Hook Form, backed by HTTP-only cookie sessions.
- **Create Post:** Users can publish **text only**, **image only**, or **text + image together**. Neither field is mandatory, while empty/whitespace-only posts are blocked.
- **Public Feed:** Displays all community posts with avatar, username, relative timestamp, content, media, likes count, and comments count.
- **Like & Comment:** Instant UI updates via TanStack React Query optimistic mutations (with safe rollback on network error), plus clickable lists of users who liked and comment threads.
- **Strictly Compliant Stack:** React.js + Material UI v7 + modular CSS. **Zero Tailwind CSS.** No unrelated wallets, offerwalls, or fake currency balances.

---

## 3. Problem-to-Capability Alignment

| Common Social Feed Pain Point | 3W Social Capability | Frontend Implementation |
| --- | --- | --- |
| Duplicate or shifting posts while scrolling live feeds | Cursor-based infinite scrolling | `useInfiniteQuery` + `IntersectionObserver` + ID deduplication across pages |
| Sluggish like/comment interactions on mobile networks | Optimistic UI updates with safe rollback | Snapshot previous cache pages in `onMutate`, restore cleanly in `onError` |
| Lost drafts when Wi-Fi blips or requests fail | Draft preservation on failure | Post composer and comment input keep unsent text/image until HTTP 2xx succeeds |
| Bright white flash on dark-mode page loads | Zero-FOUC theme hydration | Inline pre-hydration `<script>` in `index.html` reading `localStorage` before React mounts |
| Confusing first-time onboarding on compact screens | Interactive Guided Tour | 5-step spotlight tour (`GuidedTour.jsx`) highlighting real controls with keyboard navigation |
| Cluttered mobile chrome or blocked content | Safe-area mobile-first shell | Sticky header, `100dvh` dynamic viewport, `safe-area-inset-bottom` nav, drag-handle sheets |

---

## 4. Feature Showcase

### 1. Social Feed (`/`)
- TaskPlanet-inspired dark navy surface hierarchy (`#0B101E` canvas, `#151B2B` cards, `#1683E8` / `#2563EB` accents).
- Responsive three-column desktop layout (sticky left sidebar, centered `680px` feed, sticky right summary sidebar) collapsing gracefully on tablet and single-column mobile.
- Staggered card entrance with `motion/react` wrapped in `<MotionConfig reducedMotion="user">`.

### 2. Post Composer (`CreatePostCard`)
- Supports **text-only**, **image-only**, and **combined** posts via `FormData`.
- Auto-expanding textarea with character counter (`1,000` max).
- Emoji picker popover, desktop drag-and-drop image upload, **clipboard image paste** (`Ctrl+V`), **replace image** and remove controls, file type/size validation (`5 MB`), and live upload progress bar.

### 3. Reusable Post Cards (`PostCard`)
- Deterministic initials avatars when no profile image exists, clickable usernames, relative timestamps (`Just now`, `3 minutes ago`, `Yesterday`), and optional `Edited` indicator.
- Safe multiline text rendering with URL overflow wrapping and `Read more` / `Show less` expansion for long posts.
- Lazy-loaded images (`loading="lazy"`, `decoding="async"`), skeleton placeholders, broken-image fallback, and keyboard-accessible full-screen image viewer (`Escape` to close).
- Three-dot menu with profile link, share/copy link, and owner-only delete confirmation dialog.

### 4. Likes & Comments
- Optimistic **Like / Unlike** toggle with spring pop animation and rollback on API error.
- Inline counts on action buttons plus clickable summary row opening **Likes List** (bottom sheet with drag handle on mobile, dialog on desktop).
- **Comments Panel** (mobile bottom sheet with `76dvh` keyboard-aware layout; expandable inline panel on desktop) with loading skeletons, empty state, retry action, and instant count sync.

### 5. Search, Filters & Pagination
- Debounced search (`350ms`) matching post text and usernames via backend query parameters.
- Horizontally scrollable pill filters (`All Posts`, `Most Liked`, `Most Commented`, `My Posts`) with animated sliding active indicator (`layoutId="active-filter-pill"`).
- Efficient cursor-based pagination preserving loaded posts on page-fetch errors with manual retry.

### 6. Authentication (`/login`, `/signup`)
- Clean, centered auth layout matching the main feed visual system.
- Username, email, password, and confirm-password validation with password visibility toggles and inline server error handling.
- Session restoration via `GET /auth/me`, automatic 401 expiry prompt, and `AuthPromptDialog` when signed-out users try to post, like, or comment.

### 7. Profile & Settings (`/profile`, `/profile/:userId`, `/settings`)
- Public member profile displaying avatar, username, join date, bio, real post/like/comment totals (never exposing private emails), and the member's paginated posts.
- Settings screen with persisted Dark/Light theme switch, account sign-out, data-mode indicator, and **Replay guided tour** button.

### 8. Interactive 5-Step Guided Tour
- Non-intrusive dismissible welcome banner on first visit (`WelcomeTourBanner`).
- Spotlight cutout overlay guiding users through: **Header & Theme → Create Post → Smart Filters → Post Interactions → Navigation**.
- Full keyboard support (`ArrowLeft`, `ArrowRight`, `Escape`), viewport-clamped positioning, and replay buttons in the header (`?`), desktop sidebar, and Settings.

---

## 5. Complete System Architecture

```text
┌────────────────────────────────────────────────────────────────────────┐
│                       3W SOCIAL — FULL STACK                           │
├──────────────────────────┬─────────────────────────┬───────────────────┤
│   Frontend (This Dir)    │     Backend (Codex)     │   Database/Media  │
│  Vercel (Vite + React)   │  Node.js + Express API  │  MongoDB Atlas +  │
│                          │                         │  Image Storage    │
│  • Material UI v7 + CSS  │  • HTTP-only cookies    │  • users coll.    │
│  • TanStack React Query  │  • bcrypt password hash │  • posts coll.    │
│  • React Router v7       │  • Multipart uploads    │  • Cursor indexes │
│  • Axios (credentials)   │  • CORS origin checks   │  • Embedded likes │
│  • Motion + Lucide icons │  • Rate limiting        │    & comments     │
└──────────────────────────┴─────────────────────────┴───────────────────┘
```

### Core User Flow

```text
Public Feed Browse ──▶ Sign Up / Log In ──▶ HTTP-only Cookie Set
                                                   │
  ┌────────────────────────────────────────────────┘
  ▼
Create Post (Text / Image / Both) ──▶ Instant Feed Prepend
  │
  ├──▶ Like / Unlike (Optimistic UI + Cache Sync + Rollback on Error)
  ├──▶ Comment (Instant Thread Append + Count Update)
  └──▶ Search / Filter / Cursor Scroll (No Duplicate Posts)
```

---

## 6. REST API Contract

Aligned with `docs/API_CONTRACT.md` (base URL via `VITE_API_BASE_URL`, credentials included, `{ data }` success envelopes, `{ message }` error payloads):

| Method & Path | Purpose | Key Inputs / Output |
| --- | --- | --- |
| `POST /auth/register` | Create account | `username`, `email`, `password` → `user` + cookie (`201`) |
| `POST /auth/login` | Sign in | `email`, `password` → `user` + cookie |
| `GET /auth/me` | Restore session | Cookie → `user` |
| `POST /auth/logout` | Sign out | Cookie → `signedOut` |
| `GET /posts` | Public feed | `sort`, `search`, `limit`, `cursor` → `posts`, `hasMore`, `nextCursor` |
| `POST /posts` | Create post | `text` and/or multipart `image` (≤ 5 MiB) → `post` (`201`) |
| `GET /posts/:id` | Single post | → `post` |
| `DELETE /posts/:id` | Delete own post | Owner cookie → `deleted` |
| `PUT / DELETE /posts/:id/like` | Like / unlike | Cookie → updated `post` |
| `GET /posts/:id/likes` | Users who liked | → `users` |
| `GET /posts/:id/comments` | List comments | → `comments` |
| `POST /posts/:id/comments` | Add comment | `text` → `comment`, `commentsCount` (`201`) |
| `GET /users/:id` | Public profile | → `user` (`postsCount`, `totalLikesReceived`, `totalCommentsReceived`) |
| `GET /users/:id/posts` | Member posts | `limit`, `cursor` → paginated feed |

---

## 7. Technology Stack

| Layer | Technology | Version | Purpose |
| --- | --- | --- | --- |
| Build Tool | Vite | 6.x | Fast HMR dev server & chunked production bundling |
| UI Library | React | 19.x | Declarative component architecture & hooks |
| Component System | Material UI (`@mui/material`) | 7.x | Accessible UI primitives & theme overrides (**No Tailwind CSS**) |
| Styling | Custom CSS (`global.css`) | CSS3 | Tokens, responsive layout shell, safe-area rules, animations |
| Routing | React Router | 7.x | Client-side navigation with lazy-loaded routes |
| Server State | TanStack React Query | 5.x | Infinite queries, caching, optimistic updates, rollback |
| HTTP Client | Axios | 1.x | Centralized instance with `withCredentials: true` & 401 handling |
| Forms & Validation | React Hook Form + Zod | 7.x / 3.x | Accessible inline validation schemas |
| Motion | `motion` | 12.x | Subtle transitions respecting `prefers-reduced-motion` |
| Icons & Toasts | Lucide React + React Hot Toast | Latest | Consistent SVG iconography & user feedback |
| Quality | ESLint + Vitest + RTL | 9.x / 3.x | Static linting, unit & component testing |

---

## 8. Design System and Theming

Dark theme is enabled by default and persisted alongside the light theme in `localStorage` (`3w-social-theme`):

| Token | Dark Theme | Light Theme | Usage |
| --- | --- | --- | --- |
| `--app-bg` | `#0B101E` | `#F3F6FB` | Main application canvas |
| `--app-surface` | `#151B2B` | `#FFFFFF` | Post cards, composer, sidebars |
| `--app-surface-elevated` | `#1C2335` | `#EEF2F8` | Menus, popovers, toasts |
| `--app-input-bg` | `#101624` | `#F8FAFD` | Search & form inputs |
| `--app-primary` | `#1683E8` | `#2563EB` | Interactive states, active pills, icons |
| `--app-primary-accent` | `#3482FF` | `#2563EB` | Focus rings & highlights |
| `--app-text` | `#F8FAFC` | `#0F172A` | Headings & primary copy |
| `--app-text-secondary` | `#9CA5B8` | `#475569` | Timestamps, labels, muted copy |
| `--app-border` | `#252D40` | `#E2E8F0` | Subtle card & divider borders |

---

## 9. Project Structure

```text
frontend/
├── public/
├── src/
│   ├── components/
│   │   ├── common/          # BrandLogo, UserAvatar, PageTransition
│   │   ├── feedback/        # AuthPromptDialog, ConfirmDialog, EmptyState, ErrorState, PostSkeleton
│   │   ├── layout/          # AppShell, SocialHeader, RightSidebar
│   │   └── navigation/      # DesktopSidebar, MobileBottomNav
│   ├── config/              # constants.js (brand name, limits, routes, filters, emojis)
│   ├── features/
│   │   ├── auth/            # AuthLayout, authSchemas (Zod)
│   │   ├── comments/        # CommentsPanel (mobile sheet / desktop inline)
│   │   ├── likes/           # LikesModal (mobile sheet / desktop dialog)
│   │   ├── posts/           # CreatePostCard, PostCard, FeedList, FilterBar, ImageViewerModal, usePostQueries
│   │   └── tour/            # TourContext, GuidedTour, WelcomeTourBanner
│   ├── hooks/               # useDebounce
│   ├── mocks/               # Isolated dev-only mockData & mockService
│   ├── pages/               # FeedPage, SearchPage, MyPostsPage, ProfilePage, SettingsPage, LoginPage, SignupPage, NotFoundPage
│   ├── providers/           # AuthContext, ThemeContext
│   ├── routes/              # AppRouter (lazy-loaded secondary routes)
│   ├── services/            # apiClient, apiEndpoints, authService, postService, userService
│   ├── styles/              # global.css (tokens, shell, animations, safe-area rules)
│   ├── test/                # 8 Vitest test suites (14 tests)
│   ├── theme/               # MUI dark/light createAppTheme
│   ├── utils/               # formatters (initials, avatar colors, relative time, validation)
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── .gitignore
├── DEPLOYMENT_STATUS.md
├── PROGRESS.md
├── README.md
├── eslint.config.js
├── index.html
├── package.json
├── vercel.json
└── vite.config.js
```

---

## 10. Installation and Local Setup

### Prerequisites
- Node.js `v20+` (verified on `v24.17.0`)
- npm `v10+` (verified on `v12.0.2`)

### Start Locally

```bash
cd frontend
npm ci
cp .env.example .env
npm run dev
```

Or from the repository root without changing directories:

```bash
npm --prefix frontend run dev
```

Open `http://localhost:5173`.

### Environment Variables (`frontend/.env`)

| Variable | Description | Production Value |
| --- | --- | --- |
| `VITE_API_BASE_URL` | Backend REST API base URL | `https://<your-render-backend>/api` |
| `VITE_USE_MOCKS` | Enable isolated dev-only mock service | `false` (`true` for local UI dev without backend) |
| `VITE_APP_NAME` | Centralized display brand name | `3W Social` |

> Never place backend secrets, database URLs, or private API keys in `frontend/.env`.

---

## 11. Testing and Verification Gates

| Gate | Command | Latest Verified Result |
| --- | --- | --- |
| **ESLint** | `npm run lint` | Passed — `0` errors, `0` warnings |
| **Unit & Component Tests** | `npm run test` | Passed — **8 / 8 test files, 14 / 14 tests** (5.26s) |
| **Production Build** | `npm run build` | Passed — chunked `dist/` bundle (`24.47s`) |
| **Live Route Check** | Vercel `/` & `/login` | Both returned **`200 OK`** with SPA rewrite verified |

Test coverage includes:
- `formatters.test.js` (5 tests) — initials, relative time, compact counts, image validation, error extraction
- `authSchemas.test.js` (2 tests) — login & signup Zod validation rules
- `LoginPage.test.jsx` (1 test) — empty submit errors & password visibility toggle
- `CreatePostCard.test.jsx` (1 test) — empty/whitespace post prevention & enabled state
- `ThemeContext.test.jsx` (1 test) — dark default & `localStorage` persistence on toggle
- `GuidedTour.test.jsx` (1 test) — 5-step walkthrough navigation & completion persistence
- `FeedList.test.jsx` (2 tests) — pagination error retention & manual load trigger
- `ImageViewerModal.test.jsx` (1 test) — accessible image viewer behaviour

### Latest Production Bundle Breakdown (Gzipped)

| Chunk | Size (gzip) |
| --- | --- |
| `index.css` | `1.46 kB` |
| `vendor.js` (React, Router) | `15.68 kB` |
| `authSchemas.js` (Zod, RHF) | `28.17 kB` |
| `query.js` (TanStack Query, Axios) | `38.17 kB` |
| `mui.js` (Material UI, Emotion) | `93.08 kB` |
| `index.js` (App, Motion, Icons) | `139.88 kB` |
| Lazy routes (`Login`, `Signup`, `Profile`, `Search`, `MyPosts`, `Settings`, `404`) | `0.51–1.96 kB` each |

---

## 12. Engineering Trade-offs and Accessibility

| Decision | Rationale |
| --- | --- |
| **MUI v7 + CSS Variables (No Tailwind)** | Strictly satisfies the 3W assignment rule while centralizing light/dark design tokens. |
| **HTTP-Only Cookie Auth (No localStorage Tokens)** | Protects session credentials from XSS; public reads work without authentication. |
| **Isolated Mock Flag (`VITE_USE_MOCKS`)** | Keeps local UI iteration fast without ever masking real production API outages. |
| **Route-Level Code Splitting** | Secondary routes load on demand so the main Social feed paints quickly on mobile networks. |

### Accessibility Highlights
- Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<aside>`, `<article>`).
- Accessible `aria-label`, `aria-pressed`, `aria-selected`, and `role="tablist"` attributes.
- Visible `:focus-visible` keyboard rings across buttons, links, and inputs.
- Comfortable `42–44px` mobile touch targets and `prefers-reduced-motion` compliance.
- Escape-to-close on modals, drawers, image viewer, and guided tour.

---

## 13. Vercel Deployment

| Setting | Value |
| --- | --- |
| **Project Name** | `3w-social` |
| **Primary Production URL** | https://3w-social-chi.vercel.app |
| **Team Alias** | https://3w-social-true19.vercel.app |
| **Framework Preset** | `vite` |
| **Root Directory** | `frontend` |
| **Install / Build / Output** | `npm ci` · `npm run build` · `dist` |
| **SPA Rewrites** | Configured in `frontend/vercel.json` (`/(.*) → /index.html`) |

See [DEPLOYMENT_STATUS.md](./DEPLOYMENT_STATUS.md) for current deployment ID, CORS origins required on Render, and auto-deploy GitHub App setup notes.

---

## 14. Roadmap

- `[x]` TaskPlanet-inspired dark/light theme system with zero-FOUC hydration
- `[x]` Responsive 3-column desktop shell & 5-item safe-area mobile bottom navigation
- `[x]` Auth UI (Login / Signup / Session Restore / Prompt Dialog)
- `[x]` Create Post composer (text, image, or both, drag & drop, clipboard paste, emoji picker)
- `[x]` Social Feed with cursor infinite scrolling, search, and animated filter pills
- `[x]` Optimistic Likes, Likes List modal/sheet, and Comments inline/sheet
- `[x]` 5-step interactive Guided Tour with replay triggers
- `[x]` Live Vercel deployment (`https://3w-social-chi.vercel.app`)
- `[x]` 8/8 passing Vitest suites + clean ESLint + chunked production build
- `[/]` End-to-end verification against live Render backend (`VITE_USE_MOCKS=false`)
- `[ ]` Post editing support (if added to backend contract)
- `[ ]` Live Chrome/Lighthouse screenshot & CWV audit once remote debugging is enabled

---

## 15. Multi-Agent Ownership & Credits

Built for the **3W Full Stack Internship Assignment (Task 1)** using a clear workspace boundary:

- **`frontend/`:** React UI/UX, design system, animations, guided tour, tests, and Vercel deployment.
- **`backend/`:** Node.js, Express, MongoDB Atlas, authentication, uploads, and Render deployment (maintained independently).
- **`docs/`:** Shared API contract (`API_CONTRACT.md`) and integration notes (`FRONTEND_INTEGRATION.md`).

> **Checkpoints:** Track live frontend status in [PROGRESS.md](./PROGRESS.md) and [DEPLOYMENT_STATUS.md](./DEPLOYMENT_STATUS.md).
