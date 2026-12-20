# Deployment record

## Render

[3w-social-api](https://threew-social-api.onrender.com/api/health) runs on the Singapore free plan from main in [Ashmit-tiwari/w3_project_assessment](https://github.com/Ashmit-tiwari/w3_project_assessment). The service root is backend. Render runs npm ci and npm start on Node 24. Automatic deployment is enabled. Health uses /api/health and [readiness](https://threew-social-api.onrender.com/api/ready) checks Atlas.

The first deployment failed database selection. After approval, the two Render Singapore outbound ranges 74.220.52.0/24 and 74.220.60.0/24 were added to the Atlas project. Keep the database password private because these ranges are shared. The next deployment went live. Store credentials only in Render environment settings. See [runtime settings](../backend/README.md).

## Vercel

Gemini owns the existing [production site](https://3w-social-chi.vercel.app) and its deployment. Render trusts that origin and https://3w-social-true19.vercel.app. Use the [proxy rules](FRONTEND_INTEGRATION.md). Check that /api/ready returns JSON rather than the SPA document. Verify the session cookie after refresh and upon logout.

## Verification on 20 December 2026

| Check | Result |
| --- | --- |
| Render health, readiness, feed and trusted production origin | PASS |
| Atlas users and posts only, indexes, Mongoose and MCP | PASS |
| Cloudinary SDK upload, retrieval, image-only and combined posts | PASS |
| Local React desktop and mobile two-user browser flow | PASS |
| Direct Render API registration, cookie validation, logout, login, owner checks | PASS |
| Direct Render two-user likes, unlike, comments, profiles, ranking, search, 10 + 2 pagination | PASS |
| Vercel proxy | BLOCKED. The live API paths returned HTML at last check |
| Production browser sessions via Vercel | NOT RUN until proxy is live |

Generated test records and images were scoped to dedicated fictional accounts and cleaned up. No internship submission was made.

Additional Playwright checks passed for mobile guest search, automatic loading of page two, public profiles, and both image composer variants. The final Atlas check found zero users and zero posts after test cleanup. Both collections and their indexes remain in place.
