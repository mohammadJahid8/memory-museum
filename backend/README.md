# Memory Museum — Backend API

Node + Express + Mongoose REST API for The Lost & Found Memory Museum.

## Scripts

```bash
npm run dev     # start with auto-reload (node --watch)
npm start       # start once
npm run seed    # import seed/seed_stories.json into MongoDB
```

## Environment

Copy `.env.example` to `.env` and fill it in. The process fails fast at boot if a
required variable is missing (see [`src/config/env.js`](src/config/env.js)).

## Project structure

```
src/
  config/        env validation, Mongo connection, Cloudinary setup
  constants.js   categories / moods / statuses — the single source of truth
  models/        Mongoose schemas (User, Post)
  middleware/    auth (JWT), uploads (multer), central error handling
  services/      Cloudinary uploads, post query building
  controllers/   request handlers (thin; delegate to services/models)
  routes/        Express routers, composed in routes/index.js
  app.js         builds the Express app (no port)
  server.js      connects to Mongo and starts listening
seed/
  seed_stories.json   10 example stories
  seed.js             idempotent importer
```

## Design notes

- **Layered, not repetitive.** Controllers stay thin; query building lives in
  `services/post.service.js`, image uploads in `services/image.service.js`, and
  every async handler is wrapped by `utils/asyncHandler.js` so there is no
  per-route try/catch.
- **Consistent errors.** Handlers throw `ApiError`s (or let Mongoose validation
  errors bubble); `middleware/error.js` maps them to clean JSON with the correct
  status code (400 / 401 / 403 / 404 / 409).
- **Ownership is enforced server-side.** `requireAuth` gates writes, and the post
  controller verifies the author before any edit or delete.
- **No images on disk.** Multer keeps files in memory and they are streamed to
  Cloudinary; only URLs are persisted.
