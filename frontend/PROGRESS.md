# 3W Social — Frontend Progress

## Latest Checkpoint
- Phase 1 in progress: Vite + React scaffold, configuration, dependencies, theme tokens, and design system.

## Completed Features
- [x] Analyzed TaskPlanet reference screenshots (all 6 images) and assignment PDF requirements.
- [x] Initialized `frontend/` with Vite, React 19, Material UI v7, React Router v7, TanStack React Query v5, Axios, React Hook Form, Zod, Lucide React, Motion, React Hot Toast, ESLint, and Vitest.
- [x] Configured `frontend/.env.example`, `frontend/.gitignore`, and `frontend/vercel.json` SPA rewrite fallback.

## Pending Features
- [ ] Theme system (dark default + light toggle persisted locally)
- [ ] Responsive app shell (mobile sticky header, bottom nav, desktop 3-column layout)
- [ ] Authentication pages (Signup, Login, session restore, logout)
- [ ] Centralized API client + isolated development-only mock service (`VITE_USE_MOCKS=true`)
- [ ] Social Feed, Post Composer (text / image / both), Post Cards, Fullscreen Image Viewer
- [ ] Optimistic Likes + Likes List modal/bottom sheet
- [ ] Comments drawer/inline section + submission + retry
- [ ] Debounced search, filter pills (`All Posts`, `Most Liked`, `Most Commented`, `My Posts`), cursor-based infinite scroll
- [ ] Profile page + Settings dialog
- [ ] Unit & integration tests + production build verification

## Technical Decisions
- **No Tailwind CSS**: Strictly using Material UI (`@mui/material` v7) theme overrides + modular CSS (`global.css`).
- **Brand Name**: Centralized in `src/config/constants.js` as `3W Social`.
- **Single `main` branch**: All frontend commits are path-scoped to `frontend/` on `main`.
- **Mock Isolation**: Mock services only activate when `VITE_USE_MOCKS === 'true'` and never silently fall back after a failed production API call.
- **API Contract**: Checked root workspace — `docs/API_CONTRACT.md` not yet present. Using provisional REST endpoints centralized in `src/services/apiEndpoints.js`.

## API Integration Status
- Status: Provisional contract defined; mock mode enabled locally in `frontend/.env` (`VITE_USE_MOCKS=true`) while backend is developed.

## Known Issues
- None yet.
