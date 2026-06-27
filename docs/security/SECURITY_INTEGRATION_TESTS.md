# Security Integration Tests

## Overview

This document describes the security-focused integration test suite for DealVault. These tests verify that authentication, authorization, and input validation controls work as expected.

## Test Categories

### 1. Authentication Tests

- Unauthenticated requests to protected routes return `401`
- Expired JWTs are rejected
- Invalid JWT signatures are rejected
- Refresh tokens work correctly

### 2. Authorization Tests

- Contributors cannot access maintainer-only endpoints
- Maintainers cannot access admin endpoints
- Users can only modify their own resources

### 3. Input Validation Tests

- SQL injection attempts are rejected
- Oversized payloads are rejected
- Required fields validation returns `400`

### 4. Rate Limiting Tests

- Rate limits are enforced on auth endpoints
- Exceeded rate limits return `429`

### 5. Webhook Validation Tests

- GitHub webhooks with invalid signatures are rejected
- Sumsub webhooks with invalid signatures are rejected

## Running Security Tests

```bash
cd backend
npm run test:security
```

## Test File Locations

```
backend/tests/security/
├── auth.security.test.ts
├── authorization.security.test.ts
├── validation.security.test.ts
└── webhooks.security.test.ts
```

## Related Files

- [security.md](./security.md)
- [security-ci.md](./security-ci.md)
- [testing.md](./testing.md)

## TODO

- [ ] Add CSRF protection tests
- [ ] Add tests for wallet signature verification bypass attempts
- [ ] Document coverage targets for security tests
