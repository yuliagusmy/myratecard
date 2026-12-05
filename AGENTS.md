<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Security Rules (MyRateCard)

- **Server-side auth & ownership:** Never trust `userId`, email, or admin status from request bodies or query params. Always re-verify `auth.api.getSession({ headers: await headers() })` inside every Server Component and Route Handler, and filter database writes strictly by `session.user.id`.
- **Admin protection:** Every `/admin` page and `/api/admin/*` route must call `isAdminEmail()` or `requireAdminSession()` backed by the `ADMIN_EMAILS` allowlist in environment variables. Never expose admin checks solely in client components.
- **Input & URL sanitization:** Validate all request payloads with Zod, allow only `http:` / `https:` (plus safe local `/api/uploads/` or `/images/` avatar paths) before storing or rendering `<a href>` / `<img src>`, and never use `dangerouslySetInnerHTML`.
- **Secrets hygiene:** Never commit `.env*` files, never expose secret keys via `NEXT_PUBLIC_*`, and fail closed if `BETTER_AUTH_SECRET` is missing in production.
- **Abuse & upload protection:** Apply `checkRateLimit()` on write/upload/enumeration endpoints, verify image magic bytes before writing uploads, serve uploaded images with `X-Content-Type-Options: nosniff`, and clean up replaced avatar files.
