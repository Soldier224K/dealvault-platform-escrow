# Users

## Overview

This document describes the User data model and the full user lifecycle in DealVault — from registration via GitHub OAuth to KYC verification and active participation as a maintainer or contributor.

## User Model

| Field | Type | Description |
|---|---|---|
| `id` | UUID | Primary key |
| `githubId` | Integer | GitHub user ID |
| `username` | String | GitHub username |
| `email` | String | Primary email |
| `avatarUrl` | String | GitHub avatar |
| `role` | Enum | `contributor`, `maintainer`, `admin` |
| `kycStatus` | Enum | `not_started`, `pending`, `approved`, `rejected` |
| `stellarPublicKey` | String | Connected Stellar wallet address |
| `createdAt` | DateTime | Account creation timestamp |

## User Lifecycle

1. **Sign Up** — user logs in with GitHub for the first time; account created automatically
2. **KYC** — required before receiving any USDC payments
3. **Role Assignment** — default role is `contributor`; maintainer role requested separately
4. **Active Use** — user applies to issues, submits work, and receives payments

## Related Files

- [`backend/src/models/user.ts`](../backend/src/models/user.ts)
- [`backend/src/services/userService.ts`](../backend/src/services/userService.ts)
- [`backend/src/routes/users.ts`](../backend/src/routes/users.ts)
- [roles.md](./roles.md)
- [kyc-verification.md](./kyc-verification.md)
- [profile.md](./profile.md)

## TODO

- [ ] Document user deletion and GDPR right-to-erasure flow
- [ ] Add user status enum documentation
- [ ] Document wallet linking process
