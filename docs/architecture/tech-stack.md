# Tech Stack

## Overview

This document lists all major technologies used across the DealVault platform — frontend, backend, smart contracts, database, and infrastructure.

## Frontend

| Technology | Purpose |
|---|---|
| **Next.js 14** | React framework with App Router |
| **TypeScript** | Type-safe JavaScript |
| **Tailwind CSS** | Utility-first styling |
| **Freighter API** | Stellar wallet browser extension |
| **React Query** | Server-state management |
| **Axios** | HTTP client |

## Backend

| Technology | Purpose |
|---|---|
| **Node.js 18** | Runtime environment |
| **Express.js** | HTTP server framework |
| **TypeScript** | Type safety |
| **Prisma ORM** | Database ORM |
| **PostgreSQL** | Relational database |
| **Redis** | Job queue backing, session store |
| **Bull** | Background job queue |
| **Passport.js** | Authentication middleware |
| **JWT** | Stateless auth tokens |
| **Stellar SDK** | Blockchain interaction |
| **SendGrid** | Transactional email |
| **Sumsub SDK** | KYC verification |

## Smart Contracts

| Technology | Purpose |
|---|---|
| **Rust** | Contract language |
| **Soroban SDK** | Stellar smart contract framework |
| **Stellar CLI** | Contract deployment and testing |

## Infrastructure

| Technology | Purpose |
|---|---|
| **Docker / Docker Compose** | Containerization |
| **GitHub Actions** | CI/CD pipelines |
| **Stellar Horizon** | Blockchain API gateway |

## Related Files

- [architecture.md](./architecture.md)
- [folder-structure.md](./folder-structure.md)
- [contract-overview.md](./contract-overview.md)

## TODO

- [ ] Add specific version numbers for all dependencies
- [ ] Document why key technology choices were made
- [ ] Add link to `package.json` for exact dep versions
