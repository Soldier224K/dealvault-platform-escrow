# Authentication

## Overview

DealVault uses GitHub OAuth as the primary authentication method. Upon login, users receive a signed JWT access token and a refresh token stored in an HTTP-only cookie. All protected API routes require a valid JWT in the `Authorization` header.

## Auth Flow

1. User clicks "Login with GitHub"
2. Browser redirects to GitHub OAuth consent screen
3. GitHub redirects back with a `code`
4. Backend exchanges `code` for a GitHub access token
5. Backend fetches the user's GitHub profile
6. User is created/updated in the database
7. Backend issues a JWT + refresh token
8. Frontend stores the JWT in memory; refresh token in cookie

## Token Types

| Token | Storage | Expiry |
|---|---|---|
| Access Token (JWT) | Memory (frontend) | 15 minutes |
| Refresh Token | HTTP-only cookie | 7 days |

## Middleware

All protected routes use the `authenticateToken` middleware which validates the JWT signature and expiry.

## Related Files

- [`backend/src/middleware/auth.ts`](../backend/src/middleware/auth.ts)
- [`backend/src/routes/auth.ts`](../backend/src/routes/auth.ts)
- [`backend/src/services/authService.ts`](../backend/src/services/authService.ts)
- [github-oauth.md](./github-oauth.md)
- [jwt-tokens.md](./jwt-tokens.md)
- [session-management.md](./session-management.md)

## TODO

- [ ] Document token refresh endpoint request/response format
- [ ] Add logout flow documentation
- [ ] Document multi-device session handling
