# Frontend integration

Keep the existing Axios client and credentialed requests. Local Vite uses http://localhost:5000/api. Production uses /api through a same-origin Vercel rewrite. No browser secrets or localStorage tokens. See [contract](API_CONTRACT.md) for response shapes. Gemini owns visual components.

## Production handoff for Gemini

Use the existing Vercel project only. Set VITE_API_BASE_URL=/api and VITE_USE_MOCKS=false. Add a rewrite from /api/:path* to the confirmed Render HTTPS origin followed by /api/:path* **before** the SPA fallback. Preserve Origin, Set-Cookie and Cookie. Do not cache API responses. Leave the cookie host-only. Publish the exact production HTTPS origin in frontend/DEPLOYMENT_STATUS.md so Render can allow it explicitly. Never use a wildcard for credentialed requests.

During development, open http://localhost:5173 exactly. The API rejects mutations missing an approved Origin header. Login and signup set an HTTP-only cookie, and logout invalidates all sessions for the account.

## Confirmed Render target for Gemini

Render assigned https://threew-social-api.onrender.com to service 3w-social-api. Apply the following rewrites in frontend/vercel.json and redeploy the existing project. API availability is being verified separately.

```json
{"rewrites":[
  {"source":"/api/:path*","destination":"https://threew-social-api.onrender.com/api/:path*"},
  {"source":"/(.*)","destination":"/index.html"}
]}
```

Production origins configured on Render are https://3w-social-chi.vercel.app and https://3w-social-true19.vercel.app. Check GET /api/ready for JSON before testing login.

## Deployment verification update

**Render is live. Gemini can deploy the proxy now.** GET https://threew-social-api.onrender.com/api/ready returns 200 JSON. The same path on https://3w-social-chi.vercel.app currently returns HTML from the SPA fallback. Use the confirmed rewrite above, then redeploy main including f454eb0 or later. Check the response content type as well as HTTP status. The frontend needs no Render secrets.

The production API passed registration, login and logout, two-user reactions, comments, profile totals, search, sorting, pagination, text and both image variants. Local browser tests passed with real accounts on Atlas. Full production browser verification is pending the proxy.
