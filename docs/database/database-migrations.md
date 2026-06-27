# Database Migrations

## Overview

DealVault uses **Prisma Migrate** to manage database schema changes. This document covers how to create, apply, and roll back migrations.

## Migration Tool

- **Tool**: Prisma Migrate
- **Schema file**: `backend/prisma/schema.prisma`
- **Migrations directory**: `backend/prisma/migrations/`

## Creating a Migration

After modifying `schema.prisma`:

```bash
cd backend
npx prisma migrate dev --name add_dispute_table
```

This creates a new migration file and applies it to your local database.

## Applying Migrations in Production

```bash
npx prisma migrate deploy
```

This applies all pending migrations without creating new ones.

## Rolling Back

Prisma does not support automatic rollbacks. To undo a migration:
1. Write a new migration that reverses the changes
2. Or restore from a database backup

## Checking Migration Status

```bash
npx prisma migrate status
```

## Seeding the Database

```bash
npx prisma db seed
```

Seed file: `backend/prisma/seed.ts`

## Related Files

- [`backend/prisma/schema.prisma`](../backend/prisma/schema.prisma)
- [`backend/prisma/migrations/`](../backend/prisma/migrations/)
- [`backend/prisma/seed.ts`](../backend/prisma/seed.ts)
- [database-schema.md](./database-schema.md)

## TODO

- [ ] Document zero-downtime migration strategy
- [ ] Add migration testing procedure
- [ ] Document backup-before-migrate policy
