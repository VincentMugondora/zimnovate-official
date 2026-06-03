# Directus Roles & Permissions

Recommended roles and permissions configuration for the Zimnovate Directus instance.

## Roles

- Administrator
  - Full access to all collections and settings.

- Editor
  - Can create, read, update, delete `posts` and `team_members`.
  - Cannot manage system settings or users.

- Writer
  - Can create new `posts` and update posts where `author` = their user id.
  - Cannot publish (status change to `published`) unless approved by Editor or Admin.

## Example permission setup

- `posts` collection
  - Public (role: public): read published posts only (`filter: { status: { _eq: "published" } }`).
  - Editor: full CRUD.
  - Writer: create + update own posts (ownership filter), cannot change `status` to `published`.

- `team_members` collection
  - Public: read only.
  - Editor: full CRUD.

- Admin UI
  - Administrators have access to Directus admin app.

## Security recommendations

- Use service accounts for any automated scripts (webhook triggers) and store tokens in server-side environment variables.
- Rotate tokens regularly.
- Restrict public role to read-only for required collections only.
- Protect Directus admin UI behind IP allowlist or VPN for additional security in production.
