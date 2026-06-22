# Memory Museum — Frontend

React + Vite + TypeScript single-page app for The Lost & Found Memory Museum.

## Scripts

```bash
npm run dev       # Vite dev server on http://localhost:5173
npm run build     # type-check (tsc -b) and build for production
npm run preview   # preview the production build
npm run lint      # ESLint
```

## Environment

`VITE_API_URL` points at the backend API. It defaults to
`http://localhost:4000/api`; override it in `.env` for other environments.

## Project structure

```
src/
  api/          fetch client + typed resource modules (auth, posts, meta)
  context/      AuthProvider + useAuth (session, login/register/logout)
  hooks/        useMeta (cached vocabulary), useDebounce
  lib/          small pure helpers (formatting, catalogue numbers)
  components/
    ui/         reusable primitives (Button, Modal, Alert, Spinner, …)
    form/       labelled field primitives
    layout/     Navbar, Footer, Layout shell
    auth/       AuthShell, ProtectedRoute
    posts/      PostCard, ObjectModal, PostForm, filters, image inputs, …
  pages/        one component per route
  types.ts      shared domain types
```

## Styling — Tailwind CSS v4

Styling is **Tailwind CSS v4**, configured CSS-first in [`src/index.css`](src/index.css):

- The design system (palette, fonts, shadows, motion) is declared once in an
  `@theme` block, so tokens become utilities — `--color-rust` → `bg-rust` /
  `text-rust` / `border-rust`.
- Cross-cutting helpers (`container`, `eyebrow`, the custom `<select>` caret) are
  defined as `@utility` rules and reused everywhere.
- Components use utility classes directly in JSX; there are no separate
  stylesheets to keep in sync.

Other notes:

- **Server-driven vocabulary.** Category/mood/status options come from the API
  via `useMeta`, never hard-coded in the UI.
- **Reusable button styling.** `buttonClasses()` returns the shared Tailwind
  classes so `<Link>`s look identical to `<Button>`s without duplication.
