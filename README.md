# The Lost & Found Memory Museum

A shared online archive where people post objects they have lost or found, along
with the memory tied to each one. Visitors can browse and read freely; members
can register, post their own objects, and edit or delete what they have posted.

This is a full-stack application:

- **`frontend/`** — React + Vite + TypeScript single-page app.
- **`backend/`** — Node + Express REST API backed by MongoDB Atlas (Mongoose),
  with JWT auth and Cloudinary image hosting.

---

## What it does

| Capability | Visitor | Member |
| --- | :---: | :---: |
| Browse the gallery, filter and search | ✅ | ✅ |
| Read any object's full record | ✅ | ✅ |
| Register / log in / log out | — | ✅ |
| Create a post | — | ✅ |
| Edit / delete **their own** posts | — | ✅ |
| Edit / delete **someone else's** post | — | ❌ |

Authorisation is enforced on the **server**, not just hidden in the UI — the API
rejects unauthenticated writes (401) and edits/deletes of posts you don't own
(403).

---

## Prerequisites

- Node.js 18+ and npm
- A free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster (connection string)
- A free [Cloudinary](https://cloudinary.com/) account (cloud name + API key/secret)

---

## 1. Backend setup

```bash
cd backend
npm install
cp .env.example .env        # then fill in the values (see below)
npm run seed                # optional: load 10 example stories
npm run dev                 # starts the API on http://localhost:4000
```

Fill in `backend/.env`:

| Variable | What it is |
| --- | --- |
| `PORT` | API port (default `4000`) |
| `CLIENT_ORIGINS` | Comma-separated allowed origins (e.g. `http://localhost:5173`) |
| `MONGODB_URI` | Your Atlas connection string |
| `JWT_SECRET` | A long random string for signing tokens |
| `JWT_EXPIRES_IN` | Token lifetime (default `7d`) |
| `CLOUDINARY_CLOUD_NAME` / `CLOUDINARY_API_KEY` / `CLOUDINARY_API_SECRET` | From your Cloudinary dashboard |
| `CLOUDINARY_FOLDER` | Folder uploads are stored in |

Generate a JWT secret quickly:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

### Seeding

`npm run seed` imports the 10 stories in
[`backend/seed/seed_stories.json`](backend/seed/seed_stories.json), creating one
account per contributor. Every seeded account uses the password **`museum123`**
(e.g. log in as `maya@museum.example`) so you can immediately try the edit and
delete flows.

---

## 2. Frontend setup

```bash
cd frontend
npm install
cp .env.example .env        # optional; defaults to http://localhost:4000/api
npm run dev                 # starts the app on http://localhost:5173
```

Then open http://localhost:5173.

---

## API reference

Base URL: `/api`

| Method | Route | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/health` | public | Liveness check |
| `GET` | `/meta` | public | Category / mood / status vocabulary |
| `POST` | `/auth/register` | public | Create an account, returns `{ user, token }` |
| `POST` | `/auth/login` | public | Log in, returns `{ user, token }` |
| `POST` | `/auth/logout` | public | No-op for the stateless client |
| `GET` | `/auth/me` | member | The current user |
| `GET` | `/posts` | public | List posts; query: `category`, `mood`, `status`, `search` |
| `GET` | `/posts/featured` | public | The featured exhibit |
| `GET` | `/posts/mine` | member | The current user's posts |
| `GET` | `/posts/:id` | public | A single post |
| `POST` | `/posts` | member | Create a post (multipart) |
| `PUT` | `/posts/:id` | author | Update a post (multipart) |
| `DELETE` | `/posts/:id` | author | Delete a post |

Authenticated requests send `Authorization: Bearer <token>`. Image uploads are
`multipart/form-data` with a required `cover` file and up to five optional
`images` files.

---

## Tech & design notes

- **No image files are committed.** Uploads stream straight from memory to
  Cloudinary; the database stores only the resulting secure URLs.
- **One source of truth for the vocabulary.** Categories, moods and statuses are
  defined once in the backend and served at `/api/meta`, so the frontend
  dropdowns can never drift out of sync.
- **Hand-built visual direction** — paper-cream palette, Fraunces/Spectral
  serifs, and a museum-catalogue layout, taken from the project moodboard. Built
  with **Tailwind CSS v4**, configured CSS-first via an `@theme` token block in
  `frontend/src/index.css`.
- The example post shape lives in
  [`backend/example_post.json`](backend/example_post.json).
