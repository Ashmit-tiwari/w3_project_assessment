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
| Vercel proxy | PASS. Health, readiness and posts returned HTTP 200 JSON |
| Production browser sessions via Vercel | PASS. Two separate browser contexts retained secure HTTP-only sessions after refresh |

## Production walkthrough

Tested the [primary Vercel deployment](https://3w-social-chi.vercel.app) from commit `5ce793a` using Playwright. Both browser contexts used the production /api path. The checks ran in separate passes.

- At a 1280 px desktop width, a new account published a text post. At a 390 px mobile width, a second account liked it and added a comment. Reloading confirmed the reaction, the liker’s username and the comment. Unlike succeeded. A non-owner deletion returned 403 and the owner deleted the post.
- Logout invalidated the session. The current-user endpoint returned 401 and the login form restored access.
- The composer published image-only and captioned posts. Cloudinary served the uploaded images over HTTPS. After a test-runner interruption and a cleanup request error, a separate captioned upload and deletion through the post menu returned 201 and 200 respectively.
- A signed-out mobile visitor searched for a unique test term and scrolled from ten results to the last two. The author’s public profile loaded.

Generated test records and images were scoped to dedicated fictional accounts and cleaned up. No internship submission was made.

Additional Playwright checks passed for mobile guest search, automatic loading of page two, public profiles, and both image composer variants. The final Atlas check found zero users and zero posts after test cleanup. Both collections and their indexes remain in place.
