# Deployment & Migration Notes

## Environment variables

- `PUBLIC_DIRECTUS_URL` - URL of the Directus instance (e.g. https://cms.example.com)
- `PUBLIC_DIRECTUS_TOKEN` - Optional read token for Directus (public role)
- `PLAUSIBLE_API_KEY` - Server-side Plausible API key for admin proxy
- `PUBLIC_PLAUSIBLE_DOMAIN` - Domain used for Plausible client script

## Build / Revalidation

1. Configure Directus webhooks to call your hosting provider's build hook (Vercel, Netlify) on create/update/delete events for `posts` and `team_members`.
2. Alternatively, use Astro's on-demand revalidation endpoint (if your adapter supports it) and call that from Directus webhooks.

## Migration

- Use `docs/migration.sql` to initialize PostgreSQL schema if self-hosting.
- For Directus-managed schema, import `docs/directus-collections.json` via the Directus CLI or UI.

## Hosting

- Host Astro on Vercel/Netlify/Cloudflare Pages.
- Host Directus on a managed service (DigitalOcean App Platform, Render, Fly) or Docker on a VPS. Ensure Postgres is provisioned.

## Notes

- Keep admin analytics and any server-proxied endpoints behind server-side environment variables to avoid exposing keys.
- Test webhooks in a staging environment before production.
