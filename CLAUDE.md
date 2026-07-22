# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Critical: this is not the Next.js in your training data

This project runs a Next.js version with breaking changes vs. what you were trained on. Before writing any Next.js code (routing, config, data fetching, middleware, etc.), read the relevant page under `node_modules/next/dist/docs/` (organized as `01-app/`, `02-pages/`, `03-architecture/`, `04-community/`). Do not assume a convention from memory — verify it against the docs in this repo first.

One confirmed example: there is no `middleware.ts`. Route interception lives in `proxy.ts` at the project root, exporting a `proxy()` function and a `config.matcher` — same shape as old middleware, new name.

## Commands

- `bun dev` — start the dev server (uses `bun --bun next dev`)
- `bun run build` — production build
- `bun run start` — run the production build
- `bun run lint` — eslint
- No test suite is configured.

Runtime is Bun, not Node — package scripts explicitly invoke `bun --bun next ...`. Use `bun <script>` rather than `npm run`.

To apply pending better-auth schema migrations against the SQLite db: `bun scripts/migrate-auth.ts`.

## Architecture

This is a notes app: authenticated users create/edit/delete rich-text notes and can optionally publish one at a public URL. Full functional spec (Spanish) is in `notebook-spec.md` — consult it for intended behavior/business rules before changing note or sharing logic.

**Data layer — raw SQL, no ORM.** `db/client.ts` opens a `bun:sqlite` database at `db/app.db` (WAL mode) and creates the `notes` table on load if missing. `lib/notes.ts` contains all note CRUD as plain functions over raw SQL (`listNotesByUser`, `getNoteById`, `getNoteByPublicId`, `createNote`, `updateNote`, `deleteNote`, `setNotePublic`) — every query is scoped by `user_id` for authorization, and sharing works by generating a random `public_id` looked up with `is_public = 1`. Add new data access here as more raw-SQL functions, not through a query builder in app code.

**Auth — better-auth on top of bun:sqlite via Kysely.** better-auth needs a Kysely-shaped `SqliteDialect`, but `bun:sqlite`'s `Statement` API takes spread args instead of a single array. `db/bun-sqlite-dialect.ts` is an adapter (`BunSqliteDatabase`) bridging the two; `lib/auth.ts` wires it into `betterAuth(...)`. Session lookups in server code go through `lib/session.ts#getCurrentUser()`, which reads `auth.api.getSession` from request headers. Client-side auth (`signIn`/`signUp`/`signOut`/`useSession`) comes from `lib/auth-client.ts`. The auth HTTP handler is mounted as a catch-all at `app/api/auth/[...all]/route.ts`.

**Route protection is cookie-based, not session-verified, at the edge.** `proxy.ts` redirects to `/login` for `/dashboard/*` and `/notes/*` if `better-auth`'s session cookie is absent — it only checks cookie presence, not validity. Actual authorization happens per-request in API routes and pages via `getCurrentUser()`.

**API routes are thin wrappers over `lib/notes.ts`.** Every handler in `app/api/notes/**` re-checks `getCurrentUser()` and returns 401/404 itself; there's no shared middleware for this, so new note-related endpoints must repeat the same auth + ownership check.

**Note content is TipTap JSON, stored verbatim as text.** Per `notebook-spec.md`, content is persisted exactly as TipTap's JSON document (never converted to HTML for storage) in `notes.content_json`, and HTML is only produced at render time. `features/notes/tiptap-extensions.ts` defines the editor's extension set; `features/notes/Editor.tsx` is the `"use client"` TipTap editor + toolbar; `features/notes/NoteEditForm.tsx` and `NotesGrid.tsx` are the surrounding form/listing UI. Keep new editor features in sync between the extension list and any toolbar buttons.

**Folder layout** roughly follows `notebook-spec.md` §9: `app/` (routes), `components/` (generic UI, e.g. `Nav.tsx`), `features/{notes,auth}/` (feature-specific components), `lib/` (server-side logic: auth, session, notes), `db/` (SQLite client + schema + better-auth dialect adapter).

**Path alias:** `@/*` maps to the project root (see `tsconfig.json`).
