# 3W Social — Frontend Progress

## Latest Checkpoint
- UI/UX polish pass completed: added smooth `motion/react` transitions (`MotionConfig reducedMotion="user"`), animated sliding filter pill, staggered feed card entrance, ambient navy depth, and a 5-step interactive **Guided Tour** with spotlight overlay, welcome banner, keyboard controls, and replay buttons (`?` header icon, desktop sidebar, and Settings).
- All checks green: ESLint 0 errors/0 warnings, Vitest 6/6 files (11/11 tests), Vite production build succeeded.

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
