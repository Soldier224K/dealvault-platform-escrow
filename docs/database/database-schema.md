# Database Schema

## Overview

This document provides an overview of the DealVault database schema, covering all primary tables, their key fields, and relationships.

## Database

- **Engine**: PostgreSQL 15
- **ORM**: Prisma

## Core Tables

### `users`

| Column | Type | Notes |
|---|---|---|
| `id` | UUID | Primary key |
| `github_id` | Integer | Unique |
| `username` | String | GitHub username |
| `email` | String | |
| `role` | Enum | `contributor`, `maintainer`, `admin` |
| `kyc_status` | Enum | `not_started`, `pending`, `approved`, `rejected` |
| `stellar_public_key` | String | Nullable |
| `reputation_score` | Integer | Default 0 |
| `created_at` | Timestamp | |

### `repositories`

| Column | Type | Notes |
|---|---|---|
| `id` | UUID | |
| `github_url` | String | |
| `owner_id` | UUID | FK → users |
| `status` | Enum | `pending`, `approved`, `rejected` |
| `created_at` | Timestamp | |

### `campaigns`

| Column | Type | Notes |
|---|---|---|
| `id` | UUID | |
| `repository_id` | UUID | FK → repositories |
| `name` | String | |
| `total_budget` | Decimal | USDC |
| `status` | Enum | `active`, `paused`, `completed` |
| `expires_at` | Timestamp | Nullable |

### `issues`

| Column | Type | Notes |
|---|---|---|
| `id` | UUID | |
| `github_issue_id` | Integer | |
| `repository_id` | UUID | FK → repositories |
| `campaign_id` | UUID | FK → campaigns (nullable) |
| `bounty_amount` | Decimal | USDC |
| `complexity` | Enum | `easy`, `medium`, `hard` |
| `status` | Enum | `funded`, `assigned`, `in_review`, ... |
| `assignee_id` | UUID | FK → users (nullable) |

### `applications`

| Column | Type | Notes |
|---|---|---|
| `id` | UUID | |
| `issue_id` | UUID | FK → issues |
| `applicant_id` | UUID | FK → users |
| `status` | Enum | `pending`, `selected`, `rejected` |
| `cover_message` | Text | |

### `disputes`

| Column | Type | Notes |
|---|---|---|
| `id` | UUID | |
| `issue_id` | UUID | FK → issues (unique) |
| `raised_by` | UUID | FK → users |
| `status` | Enum | `open`, `resolved_contributor`, ... |

## Related Files

- [`backend/prisma/schema.prisma`](../backend/prisma/schema.prisma)
- [database-migrations.md](./database-migrations.md)
- [models.md](./models.md)

## TODO

- [ ] Add full ERD diagram
- [ ] Document all indexes
- [ ] Document soft-delete strategy
