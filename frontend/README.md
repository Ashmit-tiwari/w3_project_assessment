# 3W Social — Frontend

Responsive social media web application inspired by the **Social Page** of TaskPlanet, built for the 3W Full Stack Internship Assignment.

## Tech Stack

- **React 19** + **Vite 6** (JavaScript)
- **Material UI v7** + modular custom CSS (**no Tailwind CSS**)
- **TanStack React Query v5** (infinite scrolling, caching, optimistic updates)
- **React Router v7** (lazy-loaded non-critical routes)
- **Axios** (centralized API client with HTTP-only cookie credentials)
- **React Hook Form** + **Zod** (accessible form validation)
- **Lucide React** icons + **React Hot Toast**
- **Vitest** + **React Testing Library** + **ESLint**

## Getting Started

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:5173`.

## Environment Variables

| Variable | Description | Example |
| --- | --- | --- |
| `VITE_API_BASE_URL` | Backend REST API base URL | `http://localhost:5000/api` |
| `VITE_USE_MOCKS` | Explicitly enable isolated dev-only mock service | `false` (use `true` only for local UI dev) |
| `VITE_APP_NAME` | Centralized display brand name | `3W Social` |

When `VITE_USE_MOCKS=true`, you can log in with the fictional demo account:
- Email: `aarav@example.com`
- Password: `Password@123`

> Mock mode never silently activates when a production API request fails. Keep `VITE_USE_MOCKS=false` in production.

## Scripts

- `npm run dev` — start local Vite dev server
- `npm run build` — build production bundle into `dist/`
- `npm run preview` — preview the production build locally
- `npm run lint` — run ESLint checks
- `npm run test` — run Vitest test suite

## Deployment (Vercel)

1. Import the GitHub repository into Vercel.
2. Set **Root Directory** to `frontend`.
3. Build Command: `npm run build` · Output Directory: `dist`.
4. Add environment variables:
   - `VITE_API_BASE_URL=https://<your-render-backend>/api`
   - `VITE_USE_MOCKS=false`
5. `vercel.json` is already included for React Router SPA fallback rewrites.
