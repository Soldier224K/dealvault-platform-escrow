# User Profile

## Overview

This document describes the user profile system in DealVault, covering what profile data is stored, how users update their profiles, and what is publicly visible.

## Profile Fields

| Field | Visibility | Editable |
|---|---|---|
| GitHub username | Public | No (from GitHub) |
| Avatar | Public | No (from GitHub) |
| Bio / display name | Public | Yes |
| Email | Private | No (from GitHub) |
| Stellar wallet address | Public | Yes |
| KYC status | Private | No (system-managed) |
| Reputation score | Public | No (system-managed) |
| Member since | Public | No |

## Profile Update Endpoint

```
PATCH /api/v1/users/me
Body: { displayName, bio, stellarPublicKey }
```

## Wallet Linking

When a user links a Stellar wallet:
1. Frontend prompts the user to sign a challenge with Freighter
2. Backend verifies the signature matches the claimed public key
3. `stellarPublicKey` is stored on the user record

## Related Files

- [`backend/src/routes/users.ts`](../backend/src/routes/users.ts)
- [`backend/src/services/userService.ts`](../backend/src/services/userService.ts)
- [users.md](./users.md)
- [wallet-connection.md](./wallet-connection.md)
- [reputation-system.md](./reputation-system.md)

## TODO

- [ ] Document public profile page URL structure
- [ ] Add avatar customization if planned
- [ ] Document notification preferences stored on profile
