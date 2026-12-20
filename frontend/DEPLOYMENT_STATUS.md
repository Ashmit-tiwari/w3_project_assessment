# 3W Social — Frontend Deployment Status

## Live Vercel Deployment
- **Primary Production URL:** https://3w-social-chi.vercel.app
- **Team Alias:** https://3w-social-true19.vercel.app
- **Branch Alias:** https://3w-social-git-main-true19.vercel.app
- **Latest Deployment URL:** https://3w-social-fgcx5ahuy-true19.vercel.app
- **Deployment ID:** `dpl_AZ9hQJ9qehSAQ2DJGk28wzhtcYpH`
- **Status:** **`READY`** (`aliasError: null`, built in ~27s)
- **Deployed Commit:** `268c99b8521f9eb652c72ad2f14b809ed4fab714` (`main`)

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

## Required Public Environment Variables (Set in Vercel)
> Never add backend secrets to Vercel frontend env vars.

| Name | Production Value | Notes |
| --- | --- | --- |
| `VITE_API_BASE_URL` | `https://<your-render-backend>/api` | Do **not** use `localhost` in production. |
| `VITE_USE_MOCKS` | `false` | Keeps dev-only mock services disabled in production. |
| `VITE_APP_NAME` | `3W Social` | Optional centralized brand name override. |

## Backend Integration Status
- **Backend API:** Codex is actively implementing `backend/` (`auth`, `models`, `app.js`, `server.js`).
- **Mock Services:** Disabled in production builds (only enabled locally inside gitignored `frontend/.env`).
- **Note for Codex:** Add `https://3w-social-chi.vercel.app` (and `https://3w-social-true19.vercel.app`) to backend CORS trusted origins with `credentials: true`.
- **Automatic Deployments Note:** This deployment built directly from GitHub via Vercel MCP `gitSource`. To enable automatic push-to-deploy triggers on future `git push`, install the Vercel GitHub App in **Vercel Dashboard → `3w-social` → Settings → Git** for `Ashmit-tiwari/w3_project_assessment`.
