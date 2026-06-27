# JWT Tokens

## Overview

DealVault uses JSON Web Tokens (JWT) for stateless authentication of API requests. This document covers token structure, signing, validation, and refresh mechanics.

## Token Structure

### Access Token Payload

```json
{
  "sub": "user_uuid",
  "githubId": 12345678,
  "role": "contributor",
  "iat": 1700000000,
  "exp": 1700000900
}
```

### Fields

| Field | Description |
|---|---|
| `sub` | Internal user UUID |
| `githubId` | GitHub user ID |
| `role` | User role: `contributor`, `maintainer`, `admin` |
| `iat` | Issued at (Unix timestamp) |
| `exp` | Expiry (Unix timestamp) |

## Signing

Tokens are signed with `HS256` using the `JWT_SECRET` environment variable.

## Validation

The `authenticateToken` middleware:
1. Reads the `Authorization: Bearer <token>` header
2. Verifies signature and expiry
3. Attaches decoded payload to `req.user`

## Token Refresh

When the access token expires, the frontend sends a `POST /api/v1/auth/refresh` request. The server reads the refresh token from the HTTP-only cookie and issues a new access token.

## Related Files

- [`backend/src/middleware/auth.ts`](../backend/src/middleware/auth.ts)
- [`backend/src/utils/jwt.ts`](../backend/src/utils/jwt.ts)
- [auth.md](./auth.md)
- [session-management.md](./session-management.md)

## TODO

- [ ] Document JWT secret rotation procedure
- [ ] Add token blacklisting strategy for logout/revocation
- [ ] Document how admin tokens differ from regular user tokens
