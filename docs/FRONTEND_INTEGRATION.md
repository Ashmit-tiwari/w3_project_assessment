# Frontend integration

Keep the existing Axios client and credentialed requests. Local Vite uses http://localhost:5000/api. Production uses /api through a same-origin Vercel rewrite. No browser secrets or localStorage tokens. See [contract](API_CONTRACT.md) for response shapes. Gemini owns visual components.

## Production routing

The existing [Vercel site](https://3w-social-chi.vercel.app) runs with VITE_API_BASE_URL=/api and VITE_USE_MOCKS=false. The [rewrite configuration](../frontend/vercel.json) forwards /api/:path* to https://threew-social-api.onrender.com/api/:path* before the SPA fallback. Preserve Origin, Set-Cookie and Cookie through the proxy. Do not cache session-dependent responses.

Render trusts https://3w-social-chi.vercel.app and https://3w-social-true19.vercel.app. For local development use http://localhost:5173. Mutations require an approved Origin. Registration and login issue a host-only HTTP-only cookie. Logout invalidates all sessions for the account.

## Regression checks

Check [proxied readiness](https://3w-social-chi.vercel.app/api/ready) for HTTP 200 **and** JSON. The Axios client rejects HTML even when the SPA fallback returns HTTP 200. After a domain or routing change, repeat the [production browser walkthrough](DEPLOYMENT.md#production-walkthrough). It passed on deployment `dpl_HaAZkAdTeKg5CmcVNMGiJkVhFMB5`.
