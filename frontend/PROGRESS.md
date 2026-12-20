# 3W Social — Frontend Progress

## Latest Checkpoint
- Final visual redesign completed on the presentation layer (`frontend/` only; zero backend/API/auth/env changes):
  - Exact reference dark navy palette (`#080F1D` canvas, `#0A1220` header, `#111A29` cards, `#1C2739` inputs, `#0C315C` selected nav, `#007BFF`/`#1595FF` blue, **`#FF5B9D` pink liked heart**) and explicit radii (`16px` cards, `12px` inputs/buttons/nav, `14px` media, `50%` avatars).
  - Full-width `68px` sticky desktop header (`3W Socials` wordmark, `Ctrl+K` search shortcut, theme toggle, `?` tour, user avatar + dropdown chevron; no fake bell).
  - CSS Grid desktop shell: left sidebar (`Feed`, `Explore`, `My Posts`, `Profile`, `Settings`, `+ Create post`), centered feed (`CreatePostCard`, underline sorting tabs `Latest` / `Most liked` / `Most commented`, media-focused `PostCard` with aspect-ratio-preserving images), and live right-side `DesktopCommentsPanel` using existing React Query comment hooks.
  - Full-featured `ProfilePage`: cover banner, avatar, `@handle`, headline, bio, location, website, interests, real backend totals, `Posts` / `Media` / `About` tabs, share link, and local-preview Edit Profile dialog.
  - Mobile uncluttered: redundant floating `+` FAB removed (bottom nav already provides `Create`).
- Verification: ESLint `0` errors/`0` warnings, Vitest **9/9 suites (16/16 tests)**, Vite production build passed (`18.72s`).

## Completed Features
- [x] Analyzed all 6 TaskPlanet reference screenshots and the 3W assignment PDF.
- [x] Scaffolded `frontend/` with Vite 6, React 19, Material UI v7, React Router v7, TanStack React Query v5, Axios, React Hook Form, Zod, Lucide React, Motion, React Hot Toast, ESLint, and Vitest.
- [x] Dark navy theme enabled by default (`#0B101E` bg, `#151B2B` card, `#1683E8`/`#2563EB` accent) + persisted light theme toggle (`AppThemeProvider`).
- [x] Responsive app shell: sticky mobile header, fixed 5-item bottom nav with safe-area padding & floating `+` FAB, desktop 3-column layout with sticky left & right sidebars.
- [x] Authentication: `LoginPage`, `SignupPage`, Zod validation schemas, password visibility toggles, session restore via `/auth/me`, logout, and `AuthPromptDialog` for unauthenticated actions.
- [x] Centralized Axios API client (`withCredentials: true`, 401 handler, error extraction) and isolated development-only mock service (`VITE_USE_MOCKS=true`).
- [x] Create Post Composer: text-only, image-only, or combined; auto-expanding textarea, emoji picker, drag-and-drop image upload, preview & remove, upload progress bar, draft preservation on error.
- [x] Social Feed & Post Cards: circular initials/image avatars, relative timestamps, expandable long text (`Read more` / `Show less`), lazy-loaded images with fallback & full-screen viewer, action menu (view profile, copy link, delete with confirmation).
- [x] Likes & Comments: optimistic like/unlike with rollback on error + pulse animation, `LikesModal` (bottom sheet on mobile, dialog on desktop), `CommentsPanel` (bottom sheet on mobile, inline on desktop) with instant updates & draft preservation.
- [x] Search, Filters & Pagination: debounced backend-driven search, horizontally scrollable filter pills (`All Posts`, `Most Liked`, `Most Commented`, `My Posts`), cursor-based infinite scroll with `IntersectionObserver` and deduplication.
- [x] Pages: `FeedPage`, `SearchPage`, `MyPostsPage`, `ProfilePage`, `SettingsPage`, `NotFoundPage` with lazy-loaded non-critical routes.
- [x] Testing & Documentation: Vitest + React Testing Library tests, `README.md`, `.env.example`, and `vercel.json`.

## Pending Features
- [ ] Phase 6: Connect and verify against the live Node.js/Express backend once Codex completes it and publishes `docs/API_CONTRACT.md` (set `VITE_USE_MOCKS=false`).
- [ ] Browser visual QA across mobile/tablet/desktop viewports against the live running dev server.

## Technical Decisions
- **No Tailwind CSS**: Strictly Material UI v7 theme overrides + modular `src/styles/global.css`.
- **Single `main` branch**: All commits are path-scoped to `frontend/` on `main` (existing `origin`: `w3_project_assessment.git`).
- **Mock Isolation**: Mock services only execute when `VITE_USE_MOCKS === 'true'` and never silently fall back after a production API failure.
- **API Contract**: Provisional REST endpoints centralized in `src/services/apiEndpoints.js` for easy alignment when `docs/API_CONTRACT.md` lands.

## API Integration Status
- Status: Ready for backend integration. Local dev runs with `VITE_USE_MOCKS=true` in gitignored `frontend/.env`.

## Known Issues
- None blocking once `task-141` confirms all tests and production build pass.
