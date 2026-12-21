# 3W Socials — Frontend Progress

## Latest Checkpoint
- Latest deployed commit: **`8a6b733`** (`style(frontend): add vertical column dividers and clearer section separation`)
- Live Production URL: **https://3w-social-chi.vercel.app** (`dpl_4YVMa1VwTLk6TGYbV9vWLYArZUPH`, **`READY`**)
- Verification: ESLint `0` errors / `0` warnings, Vitest **9 / 9 suites (16 / 16 tests passed)**, Vite production build clean (`15.47s`).

## Completed Features
- [x] Custom **3W Socials** branding (`/logo-3w-socials.png`) in desktop top nav, mobile header, login/signup, auth prompt dialog, route loader, favicon, Apple touch icon, OG image, and `frontend/README.md`.
- [x] Dark navy reference palette (`#070D19` canvas, `#0A1220` header, `#121C2E` cards, `#1B283D` inputs, `#0C315C` selected nav, `#2B3A52` border, `#223047` dividers, `#007BFF`/`#1595FF` blue, **`#FF5B9D` pink liked heart**) + persisted light theme toggle with inline zero-FOUC hydration script.
- [x] Explicit border radii everywhere (`16px` cards/composer/panel, `12px` inputs/buttons/nav, `14px` media, `50%` avatars).
- [x] CSS Grid 3-column desktop shell with crisp vertical column dividers (`Left Sidebar | Center Feed | Right Comments Panel`), `68px` full-width sticky header with live `Ctrl+K` / `Cmd+K` search, theme toggle, `?` guided tour trigger, and account dropdown.
- [x] Mobile-first shell: sticky `SocialHeader`, single-column feed, underline sorting tabs with scroll-fade cue, fixed 5-item safe-area `MobileBottomNav` (redundant floating `+` FAB removed).
- [x] Post Composer (`CreatePostCard`): text-only, image-only, or combined; auto-expanding input, emoji picker, drag & drop, clipboard paste, replace/remove preview, upload progress, and draft preservation on failure.
- [x] Post Cards & Feed: circular avatars (synced app-wide), relative timestamps, URL-safe wrapping, `Read more` / `Show less`, aspect-ratio-preserving images (`decoding="async"`), full-screen viewer, optimistic like/unlike with rollback, share/copy link, owner-only delete confirmation, cursor-based infinite scroll.
- [x] Comments & Likes: live right-side `DesktopCommentsPanel` (auto-selects first post on desktop, per-post draft preservation, recenters feed when closed), mobile bottom sheets with drag handles (`CommentsPanel`, `LikesModal`).
- [x] Full-featured banner-free `ProfilePage`: clean horizontal header, **camera badge + `Save photo` / `Cancel` confirmation bar**, reactive app-wide avatar sync (`profileAvatarStore.js`), `@handle`, headline, bio, location, website, interests, real backend totals separated by vertical dividers, **`Posts` / `Media` / `About`** tabs, share profile link, and Edit Profile dialog.
- [x] Interactive 5-step Guided Tour (`GuidedTour.jsx`) accessible from `?` icon and Settings (`localStorage` persistence).
- [x] Authentication: `LoginPage`, `SignupPage`, Zod validation, password visibility toggles, HTTP-only cookie session restore via `/auth/me`, logout, and guest `AuthPromptDialog`.
- [x] Vercel same-origin `/api/:path*` proxy live against Render backend (`https://threew-social-api.onrender.com`), MongoDB Atlas, and Cloudinary (`VITE_API_BASE_URL=/api`, `VITE_USE_MOCKS=false`).

## Pending / Optional Future Work
- [ ] Run automated visual screenshot / Lighthouse audit once Chrome remote debugging is enabled (`chrome://inspect/#remote-debugging`).
- [ ] Server-side profile photo & extended bio/location/website persistence (currently stored per-user in browser `localStorage` until backend profile-edit endpoints are added).
- [ ] Uncommitted `frontend/src/features/posts/ImageViewerModal.jsx` and `frontend/src/test/ImageViewerModal.test.jsx` preserved for review.
- [ ] Backend demo seeding work in `backend/scripts/` and `backend/tests/seed.test.js` (owned by Codex).

## Technical Decisions
- **No Tailwind CSS**: Strictly Material UI v7 theme overrides + modular `src/styles/global.css`.
- **Single `main` branch**: All commits are path-scoped to `frontend/` on `main`.
- **Mock Isolation**: Disabled in production builds (`import.meta.env.DEV && ...`).
- **API Contract**: Follows `docs/API_CONTRACT.md` without modifying backend files or request shapes.
