# 3W Social API

Run npm ci with Node 24. Copy .env.example to .env for a fresh checkout and provide the following settings. Never commit local environment files.

| Setting | Purpose |
| --- | --- |
| MONGODB_URI | Atlas SRV URI with a dedicated readWrite user for 3w_social and authSource=admin |
| JWT_SECRET | Generate a unique random value of at least 32 bytes per environment |
| JWT_EXPIRES_IN | Session lifetime, default 7d |
| CLIENT_URL, ALLOWED_ORIGINS | Exact browser origin plus optional comma-separated aliases |
| CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET | Server-side SDK credentials required for image posts |
| NODE_ENV, PORT | Set production on Render and accept its assigned port. Development defaults to 5000 |
| MAX_IMAGE_SIZE_MB | Up to 5 MiB per upload |

Start with npm start or npm run dev. The API connects and initializes indexes before listening. GET /api/ready checks MongoDB. See the [contract](../docs/API_CONTRACT.md) for request examples and field names.

## Operational limits

A post accepts 1,000 characters and a comment accepts 500. Each post supports 20,000 likes and 3,000 comments. These caps keep embedded records bounded. Search is escaped literal substring matching with a five-second query deadline. Ranking uses creation time and document ID as tie-breakers. Engagement can move between pages while browsing.

Static JPEG, PNG, GIF and WebP inputs up to 25 megapixels are decoded in memory. Animated files are rejected. Cloudinary deletion is retried three times. Persistent cleanup failures require manual reconciliation. The free single-process service keeps rate limits in memory.

Tests use Node's test runner, Supertest and mongodb-memory-server-core. They do not read production environment files or require Cloudinary.
