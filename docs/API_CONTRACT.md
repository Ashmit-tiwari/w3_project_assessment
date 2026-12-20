# 3W Social REST API

Local base http://localhost:5000/api. Send credentials with requests. Mutations must come from a configured browser origin. All payloads use JSON except image uploads. Success returns `{data: ...}` and errors return `{message}`. IDs are strings and dates are UTC ISO timestamps.

| Method and path | Inputs | Data |
| --- | --- | --- |
| POST /auth/register | username, email, password | user and session cookie (201) |
| POST /auth/login | email, password | user and session cookie |
| GET /auth/me | session cookie | user |
| POST /auth/logout | session cookie | signedOut |
| GET /posts | sort, search, limit, cursor | posts, hasMore, nextCursor |
| POST /posts | text and/or multipart image up to 5 MiB | post (201) |
| GET /posts/:id | | post |
| DELETE /posts/:id | owner | deleted |
| PUT or DELETE /posts/:id/like | session | post |
| GET /posts/:id/likes | | users |
| GET /posts/:id/comments | | comments |
| POST /posts/:id/comments | text | comment, commentsCount (201) |
| DELETE /posts/:id/comments/:commentId | comment owner | commentsCount |
| GET /users | search | users |
| GET /users/:id | | user with postsCount, totalLikesReceived and totalCommentsReceived |
| GET /users/:id/posts | limit, cursor | same as feed |
| GET /health or /ready | | process or database status |

Posts expose id, author, text, imageUrl, likesCount, commentsCount, isLiked, createdAt and updatedAt. Comments expose id, author, text and createdAt. Public author objects expose id, username and avatarUrl. The server derives identity from the cookie. Public reads exclude email and credentials.

Use latest, most_liked, most_commented or mine (requires login). Pass the opaque nextCursor unchanged with the same filters. Default limit 10, maximum 30. Search matches a literal substring of text or username.

Invalid input returns 400, authentication 401, ownership/origin 403, missing records 404, duplicates or capacity 409, oversized uploads 413, unsupported media 415, rate limits 429 and unavailable dependencies 503.
