# Folder Structure

## Overview

This document explains the monorepo folder layout for the DealVault platform. Understanding this structure helps developers locate code quickly.

## Top-Level Structure

```
dealvault-platform-escrow/
├── backend/          # Express API server
├── frontend/         # Next.js app
├── contracts/        # Soroban smart contracts (Rust)
├── docker/           # Docker + Compose files
├── docs/             # This documentation
├── .github/          # GitHub Actions workflows & bot config
└── README.md
```

## Backend Structure

```
backend/
├── src/
│   ├── config/           # App configuration (env, DB, etc.)
│   ├── controllers/      # Route handlers
│   ├── middleware/        # Auth, error, rate-limit middleware
│   ├── models/           # Sequelize / Prisma models
│   ├── routes/           # Express route definitions
│   ├── services/         # Business logic
│   ├── jobs/             # Bull queue jobs
│   ├── utils/            # Shared utilities
│   └── index.ts          # App entry point
├── prisma/               # Prisma schema and migrations
├── tests/                # Unit and integration tests
└── package.json
```

## Frontend Structure

```
frontend/
├── src/
│   ├── app/              # Next.js App Router pages
│   ├── components/       # Reusable UI components
│   ├── context/          # React context providers
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # API clients, utilities
│   └── types/            # TypeScript types
└── package.json
```

## Contracts Structure

```
contracts/
├── src/                  # Rust contract source
├── tests/                # Contract integration tests
└── Cargo.toml
```

## Related Files

- [architecture.md](./architecture.md)
- [tech-stack.md](./tech-stack.md)
- [`backend/src/`](../backend/src/)
- [`frontend/src/`](../frontend/src/)

## TODO

- [ ] Update with actual current folder structure from codebase
- [ ] Document purpose of each major `services/` file
- [ ] Add contract folder detail
