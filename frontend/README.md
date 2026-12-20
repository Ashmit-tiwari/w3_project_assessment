<div align="center">
  <img src="public/logo-3w-socials.png" alt="3W Socials Logo" width="108" />
  <h1>3W SOCIAL</h1>
  <p><strong>Share Ideas, Moments & Conversations — Fast.</strong></p>
  <p>
    <em>A clean, responsive, TaskPlanet-inspired mini social post application built with React 19, Material UI v7, TanStack React Query, Node.js, Express, MongoDB Atlas, and Cloudinary.</em>
  </p>

  <p>
    <img src="https://img.shields.io/badge/React-19.x-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19" />
    <img src="https://img.shields.io/badge/Vite-6.x-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 6" />
    <img src="https://img.shields.io/badge/MUI-7.x-007FFF?style=for-the-badge&logo=mui&logoColor=white" alt="Material UI 7" />
    <img src="https://img.shields.io/badge/React%20Query-5.x-FF4154?style=for-the-badge&logo=reactquery&logoColor=white" alt="TanStack React Query" />
    <img src="https://img.shields.io/badge/Tests-14%2F14%20Passing-10B981?style=for-the-badge" alt="14/14 Passing" />
    <img src="https://img.shields.io/badge/Tailwind-Not%20Used-0B101E?style=for-the-badge" alt="No Tailwind CSS" />
  </p>

  <p>
    <a href="https://3w-social-chi.vercel.app"><strong>Live Frontend</strong></a> •
    <a href="https://threew-social-api.onrender.com/api/health">API Health</a> •
    <a href="https://threew-social-api.onrender.com/api/ready">DB Readiness</a>
  </p>

  <p>
    <a href="#-project-overview">Overview</a> •
    <a href="#-complete-feature-documentation">Features</a> •
    <a href="#-system-architecture">Architecture</a> •
    <a href="#-api-architecture--reference">API</a> •
    <a href="#-design-system--theming">Design System</a> •
    <a href="#-installation--local-setup">Setup</a> •
    <a href="#-testing--quality-assurance">Testing</a> •
    <a href="#-deployment--live-verification">Deployment</a>
  </p>
</div>

---

> [!IMPORTANT]
> **Assignment Compliance & Scope Boundary:**  
> **3W Social** is strictly a focused social posting application built for the **3W Full Stack Internship Assignment (Task 1)**, inspired by the **Social Page** of TaskPlanet.  
> It uses **Material UI v7 + custom CSS (no Tailwind CSS)**, persists only **two MongoDB collections (`users` and `posts`)**, and intentionally excludes unrelated modules such as real-money wallets, offerwalls, referral payouts, leaderboards, or private chat.

---

## 📑 Table of Contents

1. [Project Overview](#-project-overview)
2. [Complete Feature Documentation](#-complete-feature-documentation)
3. [System Architecture](#-system-architecture)
4. [End-to-End User Flow](#-end-to-end-user-flow)
5. [API Architecture & Reference](#-api-architecture--reference)
6. [Design System & Theming](#-design-system--theming)
7. [Authentication & Security Highlights](#-authentication--security-highlights)
8. [Technology Stack](#-technology-stack)
9. [Installation & Local Setup](#-installation--local-setup)
10. [Environment Variables](#-environment-variables)
11. [Testing & Quality Assurance](#-testing--quality-assurance)
12. [Project Directory Structure](#-project-directory-structure)
13. [Engineering Trade-offs & Performance](#-engineering-trade-offs--performance)
14. [Deployment & Live Verification](#-deployment--live-verification)
15. [Limitations & Future Roadmap](#-limitations--future-roadmap)
16. [Supporting Documentation](#-supporting-documentation)
17. [Ownership & Attribution](#-ownership--attribution)

---

## 🎯 Project Overview

<table>
  <tr>
    <td width="54%" valign="top">
      <h3>Problem Statement</h3>
      <p>Many small social feed prototypes fall short on real-world engineering quality:</p>
      <ul>
        <li><strong>Clunky Pagination:</strong> Offset pagination produces duplicate or shifting posts when new content arrives.</li>
        <li><strong>Sluggish Interactions:</strong> Waiting on network round trips before updating like/comment buttons feels unresponsive on mobile.</li>
        <li><strong>Lost Drafts:</strong> Transient network errors wipe out a user's carefully written post or comment.</li>
        <li><strong>Stiff Mobile UX:</strong> Desktop-first layouts break at <code>320px–390px</code> with overflow, tiny tap targets, or hidden inputs.</li>
        <li><strong>Unverified States:</strong> Missing empty, loading, error, and auth-expiry feedback confuses users.</li>
      </ul>
    </td>
    <td width="46%" valign="top">
      <h3>Our Solution</h3>
      <p><strong>3W Social</strong> delivers a crisp, mobile-first social feed backed by production APIs:</p>
      <ul>
        <li><strong>Cursor-Based Infinite Scroll:</strong> Deduplicated <code>useInfiniteQuery</code> + <code>IntersectionObserver</code> pagination.</li>
        <li><strong>Instant Optimistic UI:</strong> Immediate like/unlike feedback with safe cache rollback on error.</li>
        <li><strong>Draft Safety:</strong> Unsent post text, image previews, and comments are preserved if requests fail.</li>
        <li><strong>Native-Feeling Mobile Shell:</strong> Safe-area bottom nav, <code>100dvh</code> viewports, drag-handle sheets, and <code>42–44px</code> touch targets.</li>
        <li><strong>Guided Onboarding:</strong> Interactive 5-step spotlight tour with keyboard navigation and replay triggers.</li>
      </ul>
    </td>
  </tr>
</table>

---

## ✨ Complete Feature Documentation

| Module | Key Capabilities |
| --- | --- |
| **Social Feed (`/`)** | TaskPlanet-inspired dark navy cards, three-column desktop shell, tablet collapse, single-column mobile feed, staggered entrance motion (`reducedMotion="user"`). |
| **Create Post Composer** | **Text-only**, **image-only**, or **text + image** posts via `FormData`; auto-expanding input, emoji picker popover, desktop drag-and-drop, **clipboard image paste**, replace/remove preview controls, upload progress bar, and validation (`5 MB` limit). |
| **Reusable Post Cards** | Deterministic initials avatars, clickable author links, relative timestamps (`Just now`, `3 minutes ago`, `Yesterday`), multiline URL-safe wrapping, `Read more / Show less`, lazy-loaded images (`decoding="async"`), fallback states, full-screen image viewer, share/copy link, and owner-only delete confirmation. |
| **Likes & Comments** | Optimistic like/unlike toggle with spring pop animation and rollback on failure; clickable likes count opening **Likes List** (bottom sheet on mobile, dialog on desktop); **Comments Panel** (mobile bottom sheet / desktop inline) with instant count sync and retry. |
| **Search & Smart Filters** | Debounced (`350ms`) backend search across post text and usernames; horizontally scrollable pill filters (`All Posts`, `Most Liked`, `Most Commented`, `My Posts`) with sliding `layoutId` active indicator. |
| **Authentication (`/login`, `/signup`)** | Branded forms built with React Hook Form + Zod, password visibility toggles, session restore via `GET /auth/me`, HTTP-only cookies, 401 expiry prompt, and `AuthPromptDialog` when guests attempt protected actions. |
| **Profile & Settings (`/profile`, `/settings`)** | Public profile with avatar, bio, join date, real post/like/comment counts (never exposing private emails), member post feed, Dark/Light theme toggle, logout, and **Replay guided tour**. |
| **5-Step Guided Tour** | Dismissible first-visit welcome banner + interactive spotlight cutout highlighting **Header & Theme → Create Post → Smart Filters → Post Interactions → Navigation** (`ArrowLeft`, `ArrowRight`, `Escape`). |

---

## 🏗 System Architecture

```mermaid
flowchart LR
  User["Browser (Mobile / Desktop)"] --> Vercel["Vercel CDN (3w-social-chi.vercel.app)\nReact 19 + Vite + MUI v7"]
  Vercel -->|"Same-origin /api/:path*\n(vercel.json rewrite)"| Render["Render API (threew-social-api.onrender.com)\nNode.js + Express"]
  Render --> Atlas["MongoDB Atlas\n(users & posts collections)"]
  Render --> Cloud["Cloudinary\n(Sharp WebP image storage)"]
```

| Layer | Hosting | Responsibility |
| --- | --- | --- |
| **Frontend SPA** | Vercel (`iad1`) | Renders UI, manages React Query cache & optimistic updates, proxies `/api/*` same-origin. |
| **Backend REST API** | Render | Validates requests, checks `Origin`, issues HTTP-only cookies, processes uploads via Sharp. |
| **Database** | MongoDB Atlas | Persists **only two collections** (`users` and `posts`) with cursor & sort indexes. |
| **Media Storage** | Cloudinary | Stores resized WebP post images and serves secure HTTPS URLs. |

---

## 🔄 End-to-End User Flow

```text
Browse Public Feed ──▶ Search / Sort / Scroll (Cursor Pagination)
        │
        ▼ (Try to Post / Like / Comment)
Sign Up / Log In ──▶ HTTP-Only Session Cookie (Host-Only)
        │
        ├──▶ Create Post (Text / Image / Both) ──▶ Multipart FormData ──▶ Prepend to Feed
        ├──▶ Like / Unlike ──▶ Optimistic Update ──▶ Rollback on API Error
        └──▶ Comment ──▶ Instant Thread Append + Count Sync
```

---

## 🔌 API Architecture & Reference

Aligned with [`docs/API_CONTRACT.md`](../docs/API_CONTRACT.md). Production requests route through `/api` on Vercel with `withCredentials: true`.

| Method & Endpoint | Auth | Inputs | Response Data |
| --- | --- | --- | --- |
| `POST /api/auth/register` | Public | `username`, `email`, `password` | `user` + session cookie (`201`) |
| `POST /api/auth/login` | Public | `email`, `password` | `user` + session cookie |
| `GET /api/auth/me` | Cookie | Session cookie | `user` |
| `POST /api/auth/logout` | Cookie | Session cookie | `signedOut` |
| `GET /api/posts` | Public (`mine` requires auth) | `sort`, `search`, `limit`, `cursor` | `posts`, `hasMore`, `nextCursor` |
| `POST /api/posts` | Cookie | `text` and/or multipart `image` (≤ 5 MiB) | `post` (`201`) |
| `GET /api/posts/:id` | Public | — | `post` |
| `DELETE /api/posts/:id` | Owner | — | `deleted` |
| `PUT / DELETE /api/posts/:id/like` | Cookie | — | updated `post` |
| `GET /api/posts/:id/likes` | Public | — | `users` |
| `GET /api/posts/:id/comments` | Public | — | `comments` |
| `POST /api/posts/:id/comments` | Cookie | `text` | `comment`, `commentsCount` (`201`) |
| `GET /api/users/:id` | Public | — | `user` with post/like/comment totals |
| `GET /api/users/:id/posts` | Public | `limit`, `cursor` | paginated feed |
| `GET /api/health` · `/api/ready` | Public | — | process / database status |

---

## 🎨 Design System & Theming

Dark theme is enabled by default with a zero-FOUC inline pre-hydration script in `index.html`. Both themes persist in `localStorage` (`3w-social-theme`):

| Token | Dark Mode | Light Mode | Role |
| --- | --- | --- | --- |
| `--app-bg` | `#0B101E` | `#F3F6FB` | Main canvas background |
| `--app-surface` | `#151B2B` | `#FFFFFF` | Cards, composer, sidebars |
| `--app-surface-elevated` | `#1C2335` | `#EEF2F8` | Menus, popovers, toasts |
| `--app-input-bg` | `#101624` | `#F8FAFD` | Form & search inputs |
| `--app-primary` | `#1683E8` | `#2563EB` | Active pills, links, primary icons |
| `--app-primary-accent` | `#3482FF` | `#2563EB` | Focus rings & subtle highlights |
| `--app-text` | `#F8FAFC` | `#0F172A` | Primary text |
| `--app-text-secondary` | `#9CA5B8` | `#475569` | Secondary labels & timestamps |
| `--app-border` | `#252D40` | `#E2E8F0` | Card borders & dividers |

---

## 🛡 Authentication & Security Highlights

- **HTTP-Only Cookie Sessions:** Zero JWTs or passwords stored in `localStorage`.
- **Same-Origin Production Proxy:** `/api/:path*` rewrites through Vercel so cookies remain host-only and CORS stays strict.
- **Origin Verification:** Backend rejects mutations from unapproved origins.
- **Explicit Mock Isolation:** Development mocks execute **only** when `VITE_USE_MOCKS === 'true'` and never silently activate after production API failures.
- **Public Privacy:** Member profiles and post author snapshots never expose private email addresses.

---

## 🧰 Technology Stack

| Category | Technology | Purpose |
| --- | --- | --- |
| **Core UI** | React 19 + Vite 6 | Fast HMR, modern hooks, chunked production bundles |
| **Styling** | Material UI v7 + Custom CSS | Accessible component primitives & theme tokens (**No Tailwind CSS**) |
| **Server State** | TanStack React Query v5 | Infinite queries, caching, optimistic mutations, rollback |
| **Networking** | Axios | Credentialed requests, timeouts, 401 session expiry handling |
| **Routing** | React Router v7 | SPA routing with lazy-loaded secondary pages |
| **Forms & Validation** | React Hook Form + Zod | Inline validation for login, signup, and input constraints |
| **Motion & Icons** | Motion 12 + Lucide React | Subtle transitions (`reducedMotion="user"`) & crisp SVG icons |
| **Notifications** | React Hot Toast | Accessible success, info, and error toasts |
| **Testing & Lint** | Vitest + RTL + ESLint 9 | Automated unit/component tests & static code checks |

---

## 💻 Installation & Local Setup

### Prerequisites
- Node.js `v20+` (verified on `v24.17.0`)
- npm `v10+` (verified on `v12.0.2`)

```bash
git clone https://github.com/Ashmit-tiwari/w3_project_assessment.git
cd w3_project_assessment/frontend
npm ci
cp .env.example .env
npm run dev
```

Or directly from the repository root:

```bash
npm --prefix frontend run dev
```

Open `http://localhost:5173`.

---

## 🔐 Environment Variables

| Variable | Local (Connected) | Local (UI Mock Mode) | Production (Vercel) |
| --- | --- | --- | --- |
| `VITE_API_BASE_URL` | `http://localhost:5000/api` | `http://localhost:5000/api` | `/api` |
| `VITE_USE_MOCKS` | `false` | `true` | `false` |
| `VITE_APP_NAME` | `3W Social` | `3W Social` | `3W Social` |

> In local mock mode (`VITE_USE_MOCKS=true`), the fictional demo login is `aarav@example.com` / `Password@123`.

---

## 🧪 Testing & Quality Assurance

| Quality Gate | Command | Latest Verified Status |
| --- | --- | --- |
| **ESLint** | `npm run lint` | Passed — `0` errors, `0` warnings |
| **Vitest + RTL** | `npm run test` | Passed — **8 / 8 suites, 14 / 14 tests** (`5.26s`) |
| **Production Build** | `npm run build` | Passed — clean chunked `dist/` (`24.47s`) |
| **Live Proxy Check** | `GET /api/health` & `/api/ready` | **`200 OK`** `application/json` |
| **SPA Route Check** | `GET /login` | **`200 OK`** `text/html` |

Test suites in `src/test/`:
- `formatters.test.js` (5) · `authSchemas.test.js` (2) · `FeedList.test.jsx` (2)
- `LoginPage.test.jsx` (1) · `CreatePostCard.test.jsx` (1) · `ThemeContext.test.jsx` (1) · `GuidedTour.test.jsx` (1) · `ImageViewerModal.test.jsx` (1)

### Production Bundle Breakdown (Gzipped)

| Asset Chunk | Size (gzip) |
| --- | --- |
| `index.css` | `1.46 kB` |
| `vendor.js` (React, React DOM, Router) | `15.68 kB` |
| `authSchemas.js` (Zod, React Hook Form) | `28.17 kB` |
| `query.js` (TanStack Query, Axios) | `38.17 kB` |
| `mui.js` (Material UI, Emotion) | `93.08 kB` |
| `index.js` (App shell, Motion, Icons) | `139.88 kB` |
| Lazy route chunks (`Login`, `Signup`, `Profile`, `Search`, `MyPosts`, `Settings`, `404`) | `0.51–1.96 kB` each |

---

## 📂 Project Directory Structure

```text
frontend/
├── src/
│   ├── components/
│   │   ├── common/       # BrandLogo, UserAvatar, PageTransition
│   │   ├── feedback/     # AuthPromptDialog, ConfirmDialog, EmptyState, ErrorState, PostSkeleton
│   │   ├── layout/       # AppShell, SocialHeader, RightSidebar
│   │   └── navigation/   # DesktopSidebar, MobileBottomNav
│   ├── config/           # constants.js (brand, limits, routes, filters, emojis)
│   ├── features/
│   │   ├── auth/         # AuthLayout, authSchemas (Zod)
│   │   ├── comments/     # CommentsPanel (mobile sheet / desktop inline)
│   │   ├── likes/        # LikesModal (mobile sheet / desktop dialog)
│   │   ├── posts/        # CreatePostCard, PostCard, FeedList, FilterBar, ImageViewerModal, usePostQueries
│   │   └── tour/         # TourContext, GuidedTour, WelcomeTourBanner
│   ├── hooks/            # useDebounce
│   ├── mocks/            # Isolated dev-only mockData & mockService
│   ├── pages/            # Feed, Search, MyPosts, Profile, Settings, Login, Signup, NotFound
│   ├── providers/        # AuthContext, ThemeContext
│   ├── routes/           # AppRouter (lazy-loaded secondary routes)
│   ├── services/         # apiClient, apiEndpoints, authService, postService, userService
│   ├── styles/           # global.css (tokens, responsive shell, animations, safe-area rules)
│   ├── test/             # Vitest unit & component tests
│   ├── theme/            # MUI dark/light createAppTheme
│   ├── utils/            # formatters & validation helpers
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
├── vercel.json           # /api proxy to Render + SPA fallback
└── vite.config.js
```

---

## ⚡ Engineering Trade-offs & Performance

- **Route-Level Code Splitting:** Secondary pages load lazily so the initial Social feed stays compact.
- **Image Optimization:** Lazy loading, `decoding="async"`, skeleton placeholders, and broken-image fallbacks prevent layout shifts.
- **Memory Hygiene:** Temporary `URL.createObjectURL` previews are revoked on removal and unmount; `IntersectionObserver` instances clean up properly.
- **Motion Discipline:** Wrapped globally in `<MotionConfig reducedMotion="user">`, animating only `transform` and `opacity`.

---

## 🚀 Deployment & Live Verification

| Resource | Live URL / Detail |
| --- | --- |
| **Production Frontend (Vercel)** | https://3w-social-chi.vercel.app |
| **Team Alias** | https://3w-social-true19.vercel.app |
| **Backend API (Render)** | https://threew-social-api.onrender.com |
| **Health Check (Proxied)** | https://3w-social-chi.vercel.app/api/health → `200 OK` JSON |
| **DB Readiness (Proxied)** | https://3w-social-chi.vercel.app/api/ready → `200 OK` JSON |
| **Latest Verified Deployment** | `dpl_HaAZkAdTeKg5CmcVNMGiJkVhFMB5` (`READY`) |

See [`DEPLOYMENT_STATUS.md`](./DEPLOYMENT_STATUS.md) for full Vercel configuration and env var records.

---

## 🚧 Limitations & Future Roadmap

- **Completed:** Responsive TaskPlanet-inspired UI, auth flows, text/image/combined posting, optimistic likes & comments, cursor pagination, search/filters, dual themes, 5-step guided tour, Vercel `/api` proxy live against Render + Atlas + Cloudinary, 14/14 passing frontend tests.
- **Next Up:** Interactive end-to-end production browser screenshot & Lighthouse CWV audit once Chrome remote debugging is enabled.
- **Planned:** Post editing support (if added to backend contract) and subtle real-time activity refresh indicators.

---

## 📚 Supporting Documentation

- [Deployment Status](./DEPLOYMENT_STATUS.md)
- [Frontend Progress Log](./PROGRESS.md)
- [REST API Contract](../docs/API_CONTRACT.md)
- [Frontend Integration Notes](../docs/FRONTEND_INTEGRATION.md)
- [Backend README](../backend/README.md)

---

## 👥 Ownership & Attribution

Developed for the **3W Full Stack Internship Assignment (Task 1)** using clean directory separation:

- **Repository Owner:** Ashmit Tiwari ([`Ashmit-tiwari`](https://github.com/Ashmit-tiwari))
- **`frontend/`:** React UI/UX, design system, animations, guided tour, tests, and Vercel deployment.
- **`backend/`:** Node.js, Express, MongoDB Atlas, Cloudinary uploads, security, and Render deployment.
- **`docs/`:** Shared API contract and integration handoff records.
