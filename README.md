# 3W Social

A React and Express social feed built for the 3W internship assignment. Visitors can browse the feed and search by author or post text. Members can publish text and images, see who liked a post, comment, and delete their own posts.

[Frontend](https://3w-social-chi.vercel.app) · [API health](https://threew-social-api.onrender.com/api/health) · [Database readiness](https://threew-social-api.onrender.com/api/ready)

The deployed frontend reaches Render through a [same-origin Vercel proxy](docs/FRONTEND_INTEGRATION.md). The [deployment record](docs/DEPLOYMENT.md) covers the two-account browser walkthrough and API checks.

## Run locally

Use Node.js 24 and separate terminals. Follow the [API configuration](backend/README.md) first.

```sh
cd backend
npm ci
npm run dev
```

```sh
cd frontend
npm ci
npm run dev
```

Open http://localhost:5173. Set VITE_USE_MOCKS=false and VITE_API_BASE_URL=http://localhost:5000/api in frontend/.env.local. No secret belongs in Vite. Production bundles use /api and exclude the development data service.

## Architecture

- React, Material UI, Motion, React Query and Axios render the feed, preserve drafts and reconcile optimistic likes with the API.
- Express checks request origins and issues HTTP-only session cookies. Passwords are hashed with bcrypt. Logout advances the user's token version.
- MongoDB Atlas stores only **users** and **posts**. Posts contain author snapshots, likes and comments. Conditional updates change each embedded entry and its counter in one database operation.
- Sharp validates, resizes and converts images to WebP. Cloudinary stores the assets. The feed returns HTTPS URLs and counters without embedded lists.

## Verification

Run `npm test` and `npm run lint` in each package, then `npm run build` in frontend. Backend tests use temporary MongoDB and a storage double. The initial test run downloads a database binary. Real service checks are recorded separately.

[API contract](docs/API_CONTRACT.md) · [Integration notes](docs/FRONTEND_INTEGRATION.md) · [Backend progress](docs/BACKEND_PROGRESS.md) · [Vercel status](frontend/DEPLOYMENT_STATUS.md)
