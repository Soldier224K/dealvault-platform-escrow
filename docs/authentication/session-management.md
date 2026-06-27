# Session Management

## Overview

This document covers how user sessions are managed in DealVault, including token storage, cookie configuration, and session lifecycle.

## Session Strategy

DealVault uses a **stateless JWT** approach combined with an **HTTP-only refresh token cookie**:
- No server-side session store for access tokens
- Refresh tokens are rotated on each use and stored in Redis for revocation capability

## Cookie Configuration

```
Name: refresh_token
HttpOnly: true
Secure: true (production)
SameSite: Strict
Path: /api/v1/auth/refresh
Max-Age: 7 days
```

## Session Lifecycle

| Event | Action |
|---|---|
| Login | Issue access token + set refresh cookie |
| Access token expires | Frontend calls `/auth/refresh` automatically |
| Refresh token expires | User must re-authenticate |
| Logout | Refresh token revoked in Redis, cookie cleared |
| Password-free | N/A (GitHub OAuth only) |

## Refresh Token Rotation

On each refresh:
1. Old token is invalidated in Redis
2. New refresh token is issued and set as cookie
3. New access token is returned in response body

## Related Files

- [`backend/src/routes/auth.ts`](../backend/src/routes/auth.ts)
- [`backend/src/middleware/auth.ts`](../backend/src/middleware/auth.ts)
- [jwt-tokens.md](./jwt-tokens.md)
- [auth.md](./auth.md)

## TODO

- [ ] Document forced logout / session revocation for admin
- [ ] Add Redis key structure for refresh token storage
- [ ] Document concurrent device behavior
