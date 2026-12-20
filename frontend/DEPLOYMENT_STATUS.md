# 3W Social — Frontend Deployment Status

## Vercel Project Details
- **Project Name:** `3w-social`
- **Project ID:** `prj_8FOWEAPPGhFArMJcK6uOGdvmejkM`
- **Team ID:** `team_msFHavktbDA7nPahKvl3efAZ`
- **Plan:** Hobby
- **Framework Preset:** `vite`
- **Root Directory:** `frontend`
- **Install Command:** `npm ci`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Production Branch:** `main`
- **GitHub Repository:** `https://github.com/Ashmit-tiwari/w3_project_assessment`
- **SPA Routing:** Configured in `frontend/vercel.json` (`/(.*) -> /index.html`).

## Current Deployment Status
- **Project Created:** Yes (`3w-social` exists on Vercel).
- **Live URL:** Pending first deployment — GitHub auto-linking returned `400 bad_request`: *"To link a GitHub repository, you need to install the GitHub integration first."*
- **Action Needed (1-click in Vercel Dashboard):**
  1. Open Vercel Dashboard → **Projects → `3w-social` → Settings → Git**.
  2. Install/connect the **Vercel GitHub App** and select `Ashmit-tiwari/w3_project_assessment`.
  3. Trigger the first deployment on branch `main` (Root Directory is already `frontend`).

## Required Public Environment Variables (Set in Vercel)
> Never add backend secrets to Vercel frontend env vars.

| Name | Production Value | Notes |
| --- | --- | --- |
| `VITE_API_BASE_URL` | `https://<your-render-backend>/api` | Do **not** use `localhost` in production. |
| `VITE_USE_MOCKS` | `false` | Keeps dev-only mock services disabled in production. |
| `VITE_APP_NAME` | `3W Social` | Optional centralized brand name override. |

## Backend Integration Status
- **Backend API:** Pending Codex deployment on Render (`backend/` not yet in repository).
- **API Proxy Rules:** None configured yet; frontend uses `VITE_API_BASE_URL` with `withCredentials: true`.
- **Mock Services:** Active only in local gitignored `frontend/.env` (`VITE_USE_MOCKS=true`). Never silently activates on production errors.
- **Note for Codex:** Once Vercel deploys the first build, add its production `https://*.vercel.app` origin to backend CORS `credentials: true` trusted origins.
