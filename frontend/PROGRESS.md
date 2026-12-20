# 3W Social — Frontend Progress

## Latest Checkpoint
- Refinement passes 1–3 completed (without touching uncommitted `ImageViewerModal.jsx` / `ImageViewerModal.test.jsx`):
  - Design tokens & typography aligned (`#F8FAFC`, `#9CA5B8`, `#7D879C`, `#35405A`, `#3482FF`), spacing/radii/z-index CSS variables, inline FOUC theme guard in `index.html`, and `100dvh` dynamic viewport CSS.
  - Mobile-first polish: `42–44px` touch targets in `SocialHeader`, `"Search users and posts..."` placeholder, active top indicator bar in `MobileBottomNav`, and `overflowY: auto` + `100dvh` in `DesktopSidebar`.
  - Composer & Card polish: clipboard image paste + replace image button in `CreatePostCard`, `decoding="async"` & inline engagement counts in `PostCard`, bottom-sheet drag handles + safe-area padding in `CommentsPanel` & `LikesModal`, and gradient header band in `ProfilePage`.
- Vercel production deployment `dpl_HaAZkAdTeKg5CmcVNMGiJkVhFMB5` is **LIVE (`READY`)** at **https://3w-social-chi.vercel.app** with `/api/:path*` proxied to `https://threew-social-api.onrender.com/api/:path*`, `VITE_API_BASE_URL=/api`, and `VITE_USE_MOCKS=false`. Verified `200 OK` JSON on `/api/health`, `/api/ready`, and `/api/posts?limit=5`, plus `200 OK` HTML on `/login`.
- All checks green: ESLint `0` errors/`0` warnings, Vitest **8/8 files (14/14 tests)**, Vite production build succeeded (`dist/`).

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
