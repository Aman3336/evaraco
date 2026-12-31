# Evara Group — deployment

This repository contains the Evara Group Android-inspired website redesign, real property media, TanStack Start server routes, and the existing Supabase migrations. The repository preserves the original Lovable project's Git history. No new backend credentials are included.

## Run locally

Use Node.js 22+ and Bun. Copy `.env.example` to `.env.local` and fill in the existing Supabase project's settings.

```sh
bun install --frozen-lockfile
bun run typecheck
bun run dev
bun run build
```

## Production

Deploy as a server-rendered TanStack Start application, not a static-only SPA. The original Vite configuration uses Nitro and defaults to Cloudflare. For Cloudflare, build and use the Worker configuration generated under `.output/server/wrangler.json`. Set the private runtime environment variables on the host.

### Vercel

Import this GitHub repository in Vercel, choose the repository root and use the supplied `vercel.json`. It installs dependencies with Bun and calls `bun run build:vercel`, which uses the Nitro Vercel preset to generate the server and static assets. Do not set a static output directory manually.

For any deployment, configure the public `VITE_SUPABASE_*` values at build time, and the matching `SUPABASE_*` variables at runtime. The service-role key must be server-only. If the existing database is not available, set up the schema using the existing migration files after reviewing them against your database. Never run migrations blindly against production.

Configure Supabase authentication with the final site's URL and permitted redirect URLs. The original Google owner sign-in is restricted to the owner account already configured in the code. The AI stay matcher also requires a working Lovable API key. No booking is confirmed until the hotel confirms the reservation request.

Before launch, verify the home page, all property photos, room details, gallery, contact and mobile navigation, then test reservation submission, admin sign-in and edits against the configured backend. Do not enable public bookings if server credentials or required schema are absent.
