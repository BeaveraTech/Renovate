# Supabase migrations

Create schema changes with `npm run db:new -- <name>`. Review and apply migrations to
development with `npm run db:dry-run:dev` followed by `npm run db:push:dev`. These scripts
explicitly target the linked remote project, not the local Supabase stack.

The database scripts require the non-secret project references
`SUPABASE_DEV_PROJECT_REF` and `SUPABASE_PROD_PROJECT_REF` in the process environment.
Production commands are for the owner only: run `db:dry-run:prod` and `db:push:prod`
after reviewing the migration and confirming it is safe to apply.

The migration in this repository creates the final waitlist and partner-request schema.
Both tables have row-level security enabled and intentionally have no public policies.
