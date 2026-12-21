<div align="center">

# 3W Social

**Share ideas, moments & conversations**

A public community feed built for the 3W internship assignment. Publish a photo, find a conversation, and see who joined in.

[**Open 3W Social**](https://3w-social-chi.vercel.app) · [Browse the API](https://3w-social-chi.vercel.app/api/posts?limit=5) · [Check database readiness](https://3w-social-chi.vercel.app/api/ready)

![React 19](https://img.shields.io/badge/React-19-087ea4?style=flat-square&logo=react&logoColor=white)
![Material UI 7](https://img.shields.io/badge/Material_UI-7-007fff?style=flat-square&logo=mui&logoColor=white)
![Node.js 24](https://img.shields.io/badge/Node.js-24-417e38?style=flat-square&logo=nodedotjs&logoColor=white)
![Express 5](https://img.shields.io/badge/Express-5-24292f?style=flat-square&logo=express)
![MongoDB Atlas](https://img.shields.io/badge/MongoDB-Atlas-00684a?style=flat-square&logo=mongodb&logoColor=white)
![Cloudinary](https://img.shields.io/badge/Cloudinary-3448c5?style=flat-square&logo=cloudinary&logoColor=white)

</div>

![Desktop feed in dark mode with the composer, filters, a campus photo walk invitation and a second post](docs/images/feed.png)

## Explore the project

| Try the application | Understand the design | Run and verify |
| --- | --- | --- |
| [Product walkthrough](#product-walkthrough) | [System architecture](#system-architecture) | [Local setup](#local-setup) |
| [Mobile gallery](#mobile-gallery) | [Data model](#data-model) | [Environment variables](#environment-variables) |
| [Features and permissions](#features-and-permissions) | [Feed and concurrency](#feed-and-concurrency) | [Demo feed](#demo-feed) · [Testing](#testing) |
| [Assignment checklist](#assignment-checklist) | [Sessions and security](#sessions-and-security) | [Deployment](#deployment) |
| [Repository map](#repository-map) | [REST API](#rest-api) | [Troubleshooting](#troubleshooting) |

## Product walkthrough

The assignment asks for a shared social feed with persistent accounts, posts, likes, and comments, using **exactly two MongoDB collections**. A post holds its conversation. A user record holds the account and session version. This keeps each reaction and its counter in one atomic database update.

### Try it with two browser sessions

1. Open the [public feed](https://3w-social-chi.vercel.app). Guests can search, read comments, and visit profiles. If the feed is empty, start with a post of your own.
2. [Create an account](https://3w-social-chi.vercel.app/signup). Publish a short invitation such as “Campus photo walk this Saturday”. Add a static image if you want to test the upload path.
3. In a private window, create a second account. Search for `photo walk`, like the invitation, and leave a comment.
4. Refresh the first window. Open the like count to see the second username, then open the comments to read the reply. Check the author's profile for the totals.
5. Unlike from the second window. Delete the invitation from the first account's post menu, then log out and refresh to check the signed-out state.

> Posts and interactions are public. Use fictional details for evaluation. The site does not ship with shared demo credentials.

## Mobile gallery

| Search the feed | Join a conversation | Review a profile |
| :---: | :---: | :---: |
| [![Light theme showing search results for campus](docs/images/search.png)](docs/images/search.png) | [![Dark mobile comments sheet with two replies and a text field](docs/images/comments.png)](docs/images/comments.png) | [![Author profile in light mode showing one post, two likes and two comments](docs/images/profile.png)](docs/images/profile.png) |
| Filter results without leaving search. | Read replies and add one from the bottom sheet. | See the author's posts and engagement totals. |

These screenshots show the running React application at 1440 × 932 and 390 × 844. The examples use fictional accounts in an isolated local MongoDB instance. The live feed reflects its own data.

## Features and permissions

| Action | Guest | Signed-in member | Ownership rule |
| --- | :---: | :---: | --- |
| Browse, search, sort, open profiles | Yes | Yes | Public |
| Read comments and see who liked a post | Yes | Yes | Public |
| Publish text, a photo, or both | No | Yes | The server assigns the author |
| Like or unlike | No | Yes | One reaction per account per post |
| Comment | No | Yes | The server records the commenter |
| Delete a post | No | Yes | Post author only |
| Delete a comment through the API | No | Yes | Comment author only |
| Open My Posts | No | Yes | Scoped to the current session |

### Interface details

- **Feed.** All Posts, Most Liked, Most Commented, and My Posts share the same paginated list. Long posts collapse after 260 characters. Readers can expand text, view images, and open the author's profile.
- **Composer.** Choose, drop, or paste an image. Preview, replace, or remove it before publishing. An emoji picker, character limit, upload progress, and preserved draft help with longer posts and failed requests.
- **Reactions.** The interface updates the like state immediately. A failed request restores the previous state. Successful comments update the conversation and count using the server response.
- **Navigation.** Desktop uses a sidebar. Mobile uses a bottom navigation bar and compact action sheets. A five-step guided tour covers publishing, discovery, interactions, and navigation.
- **Preferences.** The app defaults to dark mode. Theme and tour preferences survive a reload in the same browser. Authentication lives in a separate HTTP-only cookie.

| Browser path | Purpose |
| --- | --- |
| `/` | Public feed and composer |
| `/search` | Search by post text or username |
| `/my-posts` | Current member's posts |
| `/profile`, `/profile/:userId` | Own profile or another member's profile |
| `/login`, `/signup` | Account access |
| `/settings` | Appearance, tour, and session controls |

## Assignment checklist

| Requirement | Implementation | Where to inspect |
| --- | --- | --- |
| React with Material UI and CSS | Responsive layouts, dark and light themes, no Tailwind | [Theme](frontend/src/theme/theme.js) · [CSS](frontend/src/styles/global.css) |
| Node.js and Express | JSON and multipart routes, validation, health checks | [Application](backend/src/app.js) · [Server](backend/src/server.js) |
| Signup and login | Normalized unique accounts, bcrypt and cookie sessions | [Authentication](backend/src/auth.js) |
| Two collections only | Embedded likes and comments with usernames | [Mongoose schemas](backend/src/models.js) |
| Text and image posts | Multipart form, image validation and Cloudinary storage | [Composer](frontend/src/features/posts/CreatePostCard.jsx) · [Media](backend/src/media.js) |
| Like, unlike, comment, and show counts | Conditional writes and synchronized query caches | [Social routes](backend/src/social.js) · [React Query hooks](frontend/src/features/posts/usePostQueries.js) |
| Search, rankings, profiles, pagination | Indexed sorting, cursor queries and aggregate statistics | [Feed logic](backend/src/feed.js) · [Profile](frontend/src/pages/ProfilePage.jsx) |
| Hosted frontend and backend | Vercel routes API calls to Render | [Rewrite rules](frontend/vercel.json) · [Deployment record](docs/DEPLOYMENT.md) |

## System architecture

```mermaid
flowchart LR
    B["Browser"] -->|"Page and assets"| V["Vercel · React SPA"]
    B -->|"Same-origin /api requests"| V
    V -->|"API rewrite"| R["Render · Express"]
    R -->|"Mongoose"| D[("Atlas · 3w_social")]
    R -->|"Validated WebP"| C["Cloudinary"]
    C -->|"HTTPS image delivery"| B
```

Vercel serves the application and forwards API traffic to Render. The browser sends its session cookie to the same host that served the page. Express verifies the session, reads or updates Atlas, and returns JSON. The browser loads images directly from Cloudinary using the returned HTTPS URL.

### Technology stack

| Layer | Libraries and services | Responsibility |
| --- | --- | --- |
| Client | React 19, Vite 6, React Router 7 | Rendering, bundling, page routing and lazy loading |
| UI | Material UI 7, Emotion, Motion, Lucide, React Hot Toast | Layouts, transitions, icons and feedback |
| Client data | TanStack Query 5, Axios, React Hook Form, Zod | Pagination, caching, credentialed HTTP, forms and validation |
| Server | Node.js 24, Express 5, Zod, dotenv | HTTP routing, validation and runtime configuration |
| Security | bcrypt, jsonwebtoken, cookie-parser, Helmet, cors, express-rate-limit | Password protection, session checks, headers and request limits |
| Persistence | MongoDB Atlas, Mongoose 9 | Documents, indexes, aggregation and atomic updates |
| Media | Multer, Sharp, Cloudinary | In-memory multipart parsing, image conversion and delivery |
| Verification | Node test runner, Supertest, mongodb-memory-server-core, Vitest, Testing Library, ESLint | API tests, isolated database, UI tests and linting |

Exact dependency versions are pinned in the [frontend lockfile](frontend/package-lock.json) and [backend lockfile](backend/package-lock.json).

### Publishing an image

```mermaid
sequenceDiagram
    actor Member
    participant UI as React composer
    participant API as Express
    participant CDN as Cloudinary
    participant DB as Atlas
    Member->>UI: Select a photo and optional caption
    UI->>API: POST /api/posts with cookie and multipart form
    API->>API: Check origin, session, limits and decoded format
    API->>CDN: Upload optimized WebP
    CDN-->>API: HTTPS URL, public ID and dimensions
    API->>DB: Insert post with author snapshot
    alt Insert succeeds
        DB-->>API: Saved document
        API-->>UI: 201 with public post
        UI-->>Member: Show post and refresh affected feeds
    else Insert fails
        API->>CDN: Attempt to remove unused upload
        API-->>UI: Error response
        UI-->>Member: Keep draft available for retry
    end
```

Text-only posts skip Cloudinary. For an image, the API accepts one static JPEG, PNG, WebP, or GIF up to **5 MiB** and **25 megapixels**. Sharp checks the decoded format against the declared MIME type, rotates according to metadata, fits the image inside 1920 × 1920 without enlarging it, and encodes WebP at quality 84. Assets go to `3w-social/posts`.

Deleting an owned post also requests deletion of the stored asset. The storage adapter makes up to three cleanup attempts. A persistent failure requires manual reconciliation because MongoDB and Cloudinary do not share a transaction.


## Data model

The database is `3w_social`. The [model definitions](backend/src/models.js) explicitly bind Mongoose to `users` and `posts`. The diagram shows the logical author relationship. Likes, comments, and image metadata are embedded values.

```mermaid
erDiagram
    USERS ||--o{ POSTS : authors
    USERS {
        ObjectId _id PK
        string username
        string usernameKey UK
        string email UK
        string passwordHash
        string avatarUrl
        string avatarPublicId
        int tokenVersion
        date createdAt
        date updatedAt
    }
    POSTS {
        ObjectId _id PK
        object author
        string text
        object image
        array likes
        array comments
        int likesCount
        int commentsCount
        date createdAt
        date updatedAt
    }
```

| Embedded path | Fields | Purpose |
| --- | --- | --- |
| `author` | `userId`, `username`, `avatarUrl` | Display the author without a separate user query per card |
| `image` | `url`, `publicId`, `width`, `height` | Render the asset and retain its deletion identifier on the server |
| `likes[]` | `userId`, `username`, `avatarUrl`, `createdAt` | Identify the reacting member and prevent repeated likes |
| `comments[]` | `_id`, `userId`, `username`, `avatarUrl`, `text`, `createdAt` | Preserve the conversation and enforce comment ownership |

### Indexes and query patterns

Both collections have MongoDB's default unique `_id` index. The remaining indexes match the following operations.

| Collection | Indexed fields in order | Use |
| --- | --- | --- |
| users | `usernameKey ↑` unique | Case-insensitive username uniqueness while preserving display case |
| users | `email ↑` unique | Normalized email lookup and duplicate prevention |
| posts | `createdAt ↓, _id ↓` | Newest posts first |
| posts | `author.userId ↑, createdAt ↓, _id ↓` | Profile feed and My Posts |
| posts | `likesCount ↓, createdAt ↓, _id ↓` | Most Liked |
| posts | `commentsCount ↓, createdAt ↓, _id ↓` | Most Commented |

## Feed and concurrency

### How the next page is selected

1. The client waits **350 ms** after a search edit. The API accepts up to 100 characters and matches an escaped, case-insensitive substring of the post text or author username.
2. The server sorts by the selected engagement counter when applicable, then by creation time and document ID, descending. The ID distinguishes posts with identical timestamps.
3. The query requests one extra row. With the default page size of 10, row 11 signals another page. The response contains only the first 10 and a cursor derived from row 10.
4. The next query selects rows below that boundary. Keep the same filters and pass `nextCursor` unchanged. Start over when changing the search or sort.
5. The client deduplicates by post ID, loads more near the end of the list, and keeps earlier posts visible if the next request fails. A manual button also works without an intersection observer.

**Example.** With 12 matching posts, the first response contains 10 posts and `hasMore: true`. The next response contains two posts, `hasMore: false`, and `nextCursor: null`.

See [server pagination](backend/src/feed.js), [query caching](frontend/src/features/posts/usePostQueries.js), and [feed rendering](frontend/src/features/posts/FeedList.jsx).

### Why repeated likes count once

The update matches a post only if the member's ID is absent from `likes`. MongoDB then appends the identity and increments `likesCount` in a single document write. The inverse operation requires a matching ID before removing it and decrementing the count. A repeated request cannot increment or decrement twice for the same state.

Comments use the same paired array-and-counter updates. Deletion matches both comment ID and owner ID in the same array element. Profile totals are aggregated from the author's posts.

| Operation | Cost and trade-off |
| --- | --- |
| Feed read | The response contains at most 30 cards. It omits the full likes and comments arrays. Computing `isLiked` still examines embedded user IDs. |
| Like membership and removal | Work grows with the number of embedded likes. The API caps each post at 20,000 likes. |
| Comment listing and removal | The list endpoint returns the conversation together. Each post is capped at 3,000 comments of up to 500 characters each. |
| Search | Substring matching can scan many documents. Feed aggregation has a five-second deadline. |
| Ranking | Engagement scores can change between page requests. Deduplication prevents repeated cards, but refreshing may reveal new ordering. |

## Sessions and security

1. **Register.** A username contains 3–24 letters, digits, dots, underscores, or hyphens. The email is trimmed and lowercased. Passwords require at least eight characters, uppercase, lowercase, and a digit. The API enforces bcrypt's 72-byte input limit and hashes with cost 12.
2. **Sign in.** A successful login or registration issues an HS256 JWT containing the user ID and token version. The default lifetime is seven days. The application does not store the JWT in browser local storage.
3. **Restore.** [AuthContext](frontend/src/providers/AuthContext.jsx) requests `GET /api/auth/me`. Express verifies the signature, expiry, and stored user version. A guest receives 401 on this check and can continue browsing public content.
4. **Authorize.** The server derives identity from the cookie and checks ownership on deletion. Public user representations exclude email, password hashes, token versions, and storage identifiers.
5. **Log out.** The API increments the user's token version and clears the cookie. Previously issued sessions for that account also become invalid.

| Control | Behavior |
| --- | --- |
| Cookie | `session3w` locally and `__Host-3w` in production. HTTP-only, host-only, path `/`, SameSite Lax, Secure in production |
| Origin and CSRF checks | Mutations require an exact trusted `Origin`. The API rejects missing or untrusted mutation origins. Axios sends credentials. |
| Request limits | 240 requests per minute per IP on application routes. Registration and login share a tighter limit of 30 requests per 15 minutes per IP. |
| Validation | Zod validates input. Express limits JSON to 16 KiB. Multer enforces upload limits before image processing. |
| Response handling | Helmet supplies security headers. Application responses use `private, no-store`. Axios rejects an unexpected HTML or malformed success response. |

See [authentication](backend/src/auth.js), [Express middleware](backend/src/app.js), [Axios client](frontend/src/services/apiClient.js).

## REST API

Use `/api` on the deployed frontend or `http://localhost:5000/api` during development. Paths below are relative to that base. Responses use `{ "data": ... }` on success and `{ "message": "..." }` on failure. IDs are strings and timestamps are ISO 8601 UTC values.

| Method | Path | Access | Input or result |
| --- | --- | --- | --- |
| POST | `/auth/register` | Public | Username, email, password → user and cookie, 201 |
| POST | `/auth/login` | Public | Email, password → user and cookie |
| GET | `/auth/me` | Member | Current user |
| POST | `/auth/logout` | Any session state | Clear cookie and revoke active sessions if authenticated |
| GET | `/posts` | Public, except `mine` | `search`, `sort`, `limit`, `cursor` → page |
| POST | `/posts` | Member | `text`, `image`, or both → post, 201 |
| GET | `/posts/:id` | Public | One post with viewer-specific like state |
| DELETE | `/posts/:id` | Author | Delete post and request image cleanup |
| PUT | `/posts/:id/like` | Member | Like and return the updated post |
| DELETE | `/posts/:id/like` | Member | Unlike and return the updated post |
| GET | `/posts/:id/likes` | Public | Users who liked the post |
| GET | `/posts/:id/comments` | Public | Comments with author and timestamp |
| POST | `/posts/:id/comments` | Member | `text` → comment and updated count, 201 |
| DELETE | `/posts/:id/comments/:commentId` | Comment author | Updated comment count |
| GET | `/users` | Public | `search` → up to 30 matching accounts |
| GET | `/users/:userId` | Public | Profile, post count, likes and comments received |
| GET | `/users/:userId/posts` | Public | Paginated author feed |
| GET | `/health` | Public | Process health |
| GET | `/ready` | Public | Database connection and ping |

Use `latest`, `most_liked`, `most_commented`, or `mine` for sorting. The API also accepts `mostLiked` and `mostCommented`. Page size ranges from 1 to 30. A post accepts up to 1,000 characters.

<details>
<summary><strong>Request examples, response fields, and error codes</strong></summary>

Read a public feed from any terminal with curl installed.

```sh
curl "https://3w-social-chi.vercel.app/api/posts?limit=5&sort=most_liked&search=campus"
```

An empty result is a successful page.

```json
{
  "data": {
    "posts": [],
    "hasMore": false,
    "nextCursor": null
  }
}
```

Post objects contain `id`, `author`, `text`, `imageUrl`, `likesCount`, `commentsCount`, `isLiked`, `createdAt`, and `updatedAt`. Each author contains `id`, `username`, and `avatarUrl`.

For local integration tests, run this example from a signed-in development page. It creates a real post on your configured development database. For a photo, append a browser `File` under `image`. Let the browser set the multipart boundary.

```js
const form = new FormData()
form.append('text', 'Campus photo walk this Saturday')

const response = await fetch('http://localhost:5000/api/posts', {
  method: 'POST',
  credentials: 'include',
  body: form
})
const payload = await response.json()
if (!response.ok) throw new Error(payload.message)
console.log(payload.data.post.id)
```

| Status | Meaning |
| --- | --- |
| 400 | Invalid ID, cursor, payload, or blank post or comment |
| 401 | Session missing, invalid, expired, or revoked |
| 403 | Untrusted origin or insufficient ownership |
| 404 | Unknown route or missing record |
| 409 | Duplicate account or interaction limit reached |
| 413 | Request body or upload too large |
| 415 | Unsupported or invalid image |
| 429 | Rate limit exceeded |
| 503 | Service or dependency unavailable |

</details>

See the [API contract](docs/API_CONTRACT.md) and [client endpoint map](frontend/src/services/apiEndpoints.js) for the integration details.


## Local setup

### Prerequisites

- Node.js 24, npm, and Git.
- A development MongoDB deployment. For Atlas, use a separate development project or cluster with a database user scoped to `readWrite` on `3w_social`. Allow your development IP.
- A Cloudinary account for image uploads. Text posts and the automated test suites can run without Cloudinary credentials.

> **Choose a development database before starting.** The backend explicitly selects `3w_social` and initializes its indexes. Changing the database path in a production URI alone will not isolate your development data.

### 1. Clone and install

```sh
git clone https://github.com/Ashmit-tiwari/w3_project_assessment.git
cd w3_project_assessment
npm ci --prefix backend
npm ci --prefix frontend
```

### 2. Create local settings

On a fresh clone, copy the templates once. Skip existing files to preserve your settings.

```sh
node -e "const fs=require('node:fs'); for(const [src,dst] of [['backend/.env.example','backend/.env'],['frontend/.env.example','frontend/.env.local']]) if(!fs.existsSync(dst)) fs.copyFileSync(src,dst)"
```

Set `MONGODB_URI` in `backend/.env`. Replace the empty `JWT_SECRET` with a unique random value. The following command fills only the blank template entry without printing the secret.

```sh
node -e "const fs=require('node:fs'),p='backend/.env';const s=fs.readFileSync(p,'utf8');fs.writeFileSync(p,s.replace(/^JWT_SECRET=$/m,'JWT_SECRET='+require('node:crypto').randomBytes(48).toString('hex')))"
```

Fill in all three Cloudinary fields to enable photos. Keep `VITE_USE_MOCKS=false` for full-stack development. No backend secret belongs in the frontend environment.

### 3. Start both applications

From the repository root, use separate terminals.

```sh
# Terminal 1 — Express, with Node watch mode
npm run dev --prefix backend
```

```sh
# Terminal 2 — React and Vite
npm run dev --prefix frontend
```

Open [localhost:5173](http://localhost:5173). Check [local readiness](http://localhost:5000/api/ready) for `{"data":{"status":"ready"}}`. A fresh database starts with an empty feed. Registration creates the first user. No migration or seed command is required.

## Environment variables

### Server · [backend/.env.example](backend/.env.example)

| Variable | Local value or rule | Purpose |
| --- | --- | --- |
| `NODE_ENV` | `development` | Set to `production` on Render to require HTTPS origins and secure cookies |
| `PORT` | `5000` | Render supplies its own listening port |
| `MONGODB_URI` | Required | Driver connection string. Use the appropriate authentication database and percent-encode credentials once. |
| `JWT_SECRET` | Required, at least 32 characters | Unique signing secret per environment |
| `JWT_EXPIRES_IN` | `7d` | Token and cookie lifetime |
| `CLIENT_URL` | `http://localhost:5173` | Primary trusted browser origin |
| `ALLOWED_ORIGINS` | Empty or comma-separated origins | Additional exact trusted origins |
| `CLOUDINARY_CLOUD_NAME` | Required for photos | Cloudinary product environment |
| `CLOUDINARY_API_KEY` | Required for photos | Server-side SDK key |
| `CLOUDINARY_API_SECRET` | Required for photos | Server-side SDK secret |
| `MAX_IMAGE_SIZE_MB` | `5` | Positive upload limit, at most 5 MiB |
| `LOG_LEVEL` | `info` in the template | Reserved setting. The current server uses console logging. |

### Client · [frontend/.env.example](frontend/.env.example)

| Variable | Development | Production |
| --- | --- | --- |
| `VITE_API_BASE_URL` | `http://localhost:5000/api` | The build uses `/api` on the current origin |
| `VITE_USE_MOCKS` | `false` for the real API | Development-only service excluded |
| `VITE_APP_NAME` | `3W Social` | Optional display name |

Vite exposes client variables in the delivered JavaScript. Keep database, JWT, Cloudinary, and deployment credentials exclusively on the server. Restart development processes after changing environment files.

## Demo feed

The [live feed](https://3w-social-chi.vercel.app/) includes 15 fictional accounts with two posts each. Search for `tara.trails` to see a travel journal or `ishaan.codes` for coding posts. The original batch spans the 15 days before insertion.

| Content | Initial count |
| --- | ---: |
| Photo with caption | 18 |
| Text only | 8 |
| Photo only | 4 |
| Likes from demo accounts | 212 (2–12 per post) |
| Comments from demo accounts | 77 (0–6 per post) |

The [manifest](backend/scripts/demo-data.json) lists usernames, captions, timing, comments and Pexels photo IDs. The [media script](backend/scripts/demo-media.js) generates 15 illustrated avatars and prepares 22 photographs under the [Pexels license](https://www.pexels.com/license/). Cloudinary stores the images under `3w-social/demo/v1` with overwrite disabled. Each account has an invalid email domain and an independent random password discarded after hashing.

### Reusing the seed

After local setup, check that the backend environment points to the intended database and Cloudinary account. Use a transaction-capable MongoDB deployment with the application collections and indexes already initialized. Run the first command inside the backend directory to preview missing records. Use the second only when you intend to insert them.

```sh
node scripts/seed-demo.js
node scripts/seed-demo.js --apply
```

The [seed](backend/scripts/seed-demo.js) stages media before inserting missing documents in a transaction. A failed database write may leave reusable media in Cloudinary. Stable IDs prevent duplicate inserts. A repeat run skips existing records, preserving subsequent reactions and edits. The seed never runs during normal application startup.

To inventory the batch, use the filter `{ "demo.batch": "3w-social-demo-v1" }` separately in `users` and `posts`. The private `demo.key` identifies each record. Check for later interactions by real users before considering removal. There is no automatic cleanup or reset.

## Testing

Run the checks from the repository root.

```sh
npm run lint --prefix backend
npm test --prefix backend
npm run lint --prefix frontend
npm test --prefix frontend
npm run build --prefix frontend
```

| Check | Verified scope | Result |
| --- | --- | --- |
| [Backend integration tests](backend/tests/api.test.js) | Registration, conflicts, login, revocation, origin enforcement, multipart validation, cleanup, permissions, concurrent reactions, comments, search and sorting | 3 tests passed |
| [Seed integration test](backend/tests/seed.test.js) | Repeat runs, collision protection and preservation of later comments | 1 test passed |
| [Frontend tests](frontend/src/test) | Forms, composer, tour, theme, formatting, feed recovery, credentials and invalid response handling | 15 tests passed across 8 tracked files |
| ESLint | Frontend and backend | Passed |
| Vite | Production bundle | Built successfully |
| Deployed browser walkthrough | Two accounts, secure sessions, public search, profiles, interactions, uploads and deletion | [Passed on 20 December 2026](docs/DEPLOYMENT.md#production-walkthrough) |

The backend tests launch a temporary MongoDB instance. The first run downloads a MongoDB binary and needs network access and free disk space. Tests use a storage double for Cloudinary. A separate live walkthrough verified actual HTTPS image delivery and persistence after refresh. The browser walkthrough is documented separately from the npm test suites.

## Deployment

| Component | Production target | Configuration |
| --- | --- | --- |
| Frontend | [3w-social-chi.vercel.app](https://3w-social-chi.vercel.app) | Vercel, root `frontend`, `npm ci`, `npm run build`, output `dist` |
| API | [threew-social-api.onrender.com](https://threew-social-api.onrender.com/api/health) | Render free web service in Singapore, root `backend`, `npm ci`, `npm start` |
| Database | MongoDB Atlas · `3w_social` | Dedicated database user and approved network ranges |
| Media | Cloudinary · `3w-social/posts` | SDK uploads from Express and HTTPS delivery to the browser |

The [Vercel rewrite](frontend/vercel.json) forwards `/api/:path*` to Render **before** the catch-all React route. Keep the production origin and any approved aliases in the API allowlist. The frontend and API can be deployed independently from `main`.

The server connects to MongoDB and initializes indexes before listening on `0.0.0.0`. On SIGINT or SIGTERM it stops accepting requests and disconnects from MongoDB, with a 15-second shutdown deadline.

| Diagnostic | Expected result | What it checks |
| --- | --- | --- |
| [Direct health](https://threew-social-api.onrender.com/api/health) | `200`, status `ok` | Express can respond |
| [Direct readiness](https://threew-social-api.onrender.com/api/ready) | `200`, status `ready` | Mongoose has a connection and MongoDB answers a ping |
| [Proxied readiness](https://3w-social-chi.vercel.app/api/ready) | The same JSON | Vercel reaches the API |
| [Public feed](https://3w-social-chi.vercel.app/api/posts?limit=5) | JSON containing `posts`, `hasMore`, and `nextCursor` | A public read through the full stack |
| [Login route](https://3w-social-chi.vercel.app/login) | HTML application shell | The SPA fallback handles a deep link |

## Troubleshooting

| Symptom | First check |
| --- | --- |
| The first request is slow | Allow the free Render instance to start, then compare direct health with readiness. |
| The API returns HTTP 200 with HTML | Inspect rewrite order. A React fallback can mask a missing API route. Check the content type before treating a response as successful. |
| Sign-in or posting returns 403 | Match protocol, hostname, and port exactly. `localhost` and `127.0.0.1` are different origins. Non-browser write requests must also supply an approved Origin. |
| The session disappears on refresh | Check that the browser uses the same-origin production proxy, passes cookies, and receives a secure cookie over HTTPS. |
| Atlas cannot connect | Verify the database user, credential encoding, cluster hostname, and network access for the requesting machine or service. Keep access restricted. |
| Text posts work but images fail | Check all three Cloudinary settings, the file format, animation, size and dimensions. Inspect 413, 415 and 503 responses separately. |
| Local changes do not persist | Verify that development mock mode is off and the client points to the running Express API. |
| A later feed page fails | Retry that page. If the sort or search changed, restart from the first page with no cursor. |

## Repository map

```text
w3_project_assessment/
├── backend/
│   ├── src/
│   │   ├── app.js          Express middleware, health and errors
│   │   ├── auth.js         Registration, login, session verification and logout
│   │   ├── feed.js         Search, projections, ranking and cursors
│   │   ├── media.js        Sharp and Cloudinary adapter
│   │   ├── models.js       Mongoose schemas, indexes and connection
│   │   ├── server.js       Startup and graceful shutdown
│   │   └── social.js       Posts, reactions, comments and profiles
│   ├── scripts/            Demo manifest, avatar generation and transactional seed
│   ├── tests/              Isolated API and seed integration tests
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/     Shared controls, feedback, layout and navigation
│   │   ├── config/         Routes, filters, limits and API selection
│   │   ├── features/       Auth, posts, likes, comments and tour
│   │   ├── hooks/          Shared React hooks
│   │   ├── mocks/          Explicit development fixtures
│   │   ├── pages/          Feed, search, profile, settings and auth screens
│   │   ├── providers/      Authentication and theme state
│   │   ├── routes/         React Router configuration
│   │   ├── services/       Axios client and API adapters
│   │   ├── styles/         Global CSS and motion preferences
│   │   ├── test/           Vitest and Testing Library tests
│   │   ├── theme/          Material UI tokens and overrides
│   │   └── utils/          Formatting and error helpers
│   ├── .env.example
│   └── vercel.json         API proxy and SPA routing
├── docs/                   API, deployment, integration and screenshots
├── project inspirations/   Visual references
└── README.md
```

## Limits and possible improvements

| Current behavior | Possible next step |
| --- | --- |
| The active member sees immediate updates. Other open sessions see changes on refresh or refetch. | Add targeted revalidation or a server event stream if live cross-session updates become necessary. |
| Likes and comments share a bounded post document. Large conversations are returned in one response. | Page embedded interactions while keeping the two-collection constraint. |
| Literal substring search may scan many posts. | Benchmark representative data before introducing a dedicated search index. |
| Rate limits are held in process memory. | Revisit shared rate limiting before scaling to multiple API instances. |
| Cloudinary cleanup can fail after a post is removed. | Add a reconciliation task that checks assets against stored public IDs. |

## Further reading

- [Frontend guide](frontend/README.md) and [backend guide](backend/README.md)
- [REST contract](docs/API_CONTRACT.md) and [frontend integration](docs/FRONTEND_INTEGRATION.md)
- [Deployment and browser verification](docs/DEPLOYMENT.md) and [Vercel status](frontend/DEPLOYMENT_STATUS.md)
- [Backend progress](docs/BACKEND_PROGRESS.md) and [frontend progress](frontend/PROGRESS.md)

**Repository owner** · [Ashmit-tiwari](https://github.com/Ashmit-tiwari) · [Source code](https://github.com/Ashmit-tiwari/w3_project_assessment)

No standalone license file is included in this repository.

[Back to top](#3w-social)
