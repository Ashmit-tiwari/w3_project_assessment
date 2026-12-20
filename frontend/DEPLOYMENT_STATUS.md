# 3W Social — Frontend Deployment Status

## Live Production Status: CONNECTED & VERIFIED
- **Primary Production URL:** https://3w-social-chi.vercel.app
- **Team Alias:** https://3w-social-true19.vercel.app
- **Branch Alias:** https://3w-social-git-main-true19.vercel.app
- **Latest Deployment URL:** https://3w-social-eotorp0bh-true19.vercel.app
- **Deployment ID:** `dpl_HaAZkAdTeKg5CmcVNMGiJkVhFMB5`
- **Status:** **`READY`** (`aliasError: null`, built in ~29s)
- **Deployed Commit:** `5ce793a67a8a0fe9309a466077fea8613596fcfb` (`main`)

## Verified Same-Origin API Proxy (Vercel → Render)
Rewrite configured in `frontend/vercel.json`:
- `/api/:path*` → `https://threew-social-api.onrender.com/api/:path*`
- `/(.*)` → `/index.html` (SPA fallback)

| Endpoint | Status | Content-Type | Response |
| --- | --- | --- | --- |
| `GET https://3w-social-chi.vercel.app/api/health` | `200 OK` | `application/json; charset=utf-8` | `{"data":{"status":"ok"}}` |
| `GET https://3w-social-chi.vercel.app/api/ready` | `200 OK` | `application/json; charset=utf-8` | `{"data":{"status":"ready"}}` |
| `GET https://3w-social-chi.vercel.app/api/posts?limit=5` | `200 OK` | `application/json; charset=utf-8` | `{"data":{"posts":[],"hasMore":false,"nextCursor":null}}` (`private, no-store`, `allow-credentials: true`) |
| `GET https://3w-social-chi.vercel.app/login` | `200 OK` | `text/html; charset=utf-8` | SPA HTML |

## Vercel Project & Environment Variables
- **Project Name:** `3w-social` (`prj_8FOWEAPPGhFArMJcK6uOGdvmejkM`)
- **Team ID:** `team_msFHavktbDA7nPahKvl3efAZ` (Hobby plan)
- **Framework:** `vite` · **Root:** `frontend` · **Install:** `npm ci` · **Build:** `npm run build` · **Output:** `dist`
- **Configured Public Env Vars (`production` & `preview`):**
  - `VITE_API_BASE_URL=/api`
  - `VITE_USE_MOCKS=false`

## Backend Integration Status
- **Render Backend:** https://threew-social-api.onrender.com (live, MongoDB Atlas connected, Cloudinary uploads verified by Codex).
- **Mock Services:** Disabled in production (`VITE_USE_MOCKS=false`).
- **Remaining:** Full interactive browser test on production (signup/login/post/like/comment) once Chrome remote debugging is enabled or tested manually by the user.
