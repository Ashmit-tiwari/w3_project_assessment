# 3W Socials — Frontend Deployment Status

## Live Production Status: CONNECTED & VERIFIED
- **Primary Production URL:** https://3w-social-chi.vercel.app
- **Team Alias:** https://3w-social-true19.vercel.app
- **Branch Alias:** https://3w-social-git-main-true19.vercel.app
- **Latest Deployment URL:** https://3w-social-8y7ut2u4u-true19.vercel.app
- **Deployment ID:** `dpl_4YVMa1VwTLk6TGYbV9vWLYArZUPH`
- **Status:** **`READY`** (`aliasError: null`, built in ~28s)
- **Deployed Commit:** `8a6b733d043c0f214c52d688e5697653278ae692` (`main`)

## Verified Same-Origin API Proxy (Vercel → Render)
Rewrite configured in `frontend/vercel.json`:
- `/api/:path*` → `https://threew-social-api.onrender.com/api/:path*`
- `/(.*)` → `/index.html` (SPA fallback)

| Endpoint | Status | Content-Type | Last Verified |
| --- | --- | --- | --- |
| `GET https://3w-social-chi.vercel.app/api/health` | `200 OK` | `application/json; charset=utf-8` | Live JSON `{"data":{"status":"ok"}}` |
| `GET https://3w-social-chi.vercel.app/api/ready` | `200 OK` | `application/json; charset=utf-8` | Live JSON `{"data":{"status":"ready"}}` |
| `GET https://3w-social-chi.vercel.app/api/posts?limit=3` | `200 OK` | `application/json; charset=utf-8` | Real populated feed returned (`Alex`, `likesCount: 1`) |
| `GET https://3w-social-chi.vercel.app/login` | `200 OK` | `text/html; charset=utf-8` | SPA rewrite verified |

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
- **Remaining:** Optional live Chrome screenshot/Lighthouse QA once remote debugging is enabled (`chrome://inspect/#remote-debugging`).
