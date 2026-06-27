# Database Testing

## Overview

This document covers how the DealVault backend manages its test database, including setup, seeding, and teardown.

## Test Database Strategy

Integration tests run against a dedicated **test PostgreSQL database**, separate from the development and production databases.

## Setup

### Using Docker

```bash
docker compose up -d postgres-test
```

The test database is configured via:
```
DATABASE_URL=postgresql://user:pass@localhost:5433/dealvault_test
```

### Migrations

Run migrations on the test database before running tests:

```bash
DATABASE_URL=<test_db_url> npx prisma migrate deploy
```

## Test Lifecycle

Each integration test suite:
1. **Before all**: Applies migrations, seeds baseline data
2. **Before each**: Wraps each test in a database transaction
3. **After each**: Rolls back the transaction (keeps DB clean)
4. **After all**: Drops test-specific data

## Seeding

The test seed file creates:
- 3 users (admin, maintainer, contributor)
- 1 approved repository
- 1 active campaign
- 3 funded issues

```bash
DATABASE_URL=<test_db_url> npx prisma db seed
```

## Related Files

- [`backend/prisma/seed.ts`](../backend/prisma/seed.ts)
- [`backend/tests/helpers/db.ts`](../backend/tests/helpers/db.ts)
- [testing.md](./testing.md)
- [database-migrations.md](./database-migrations.md)

## TODO

- [ ] Document factory functions for test data creation
- [ ] Add test DB cleanup CI step
- [ ] Document parallel test execution with isolated schemas
