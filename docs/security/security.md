# Security

## Overview

This document provides a high-level overview of the security practices and controls implemented in the DealVault platform.

## Authentication & Authorization

- All API endpoints require JWT authentication (except public routes)
- Role-based access control enforced on all sensitive endpoints
- Admin routes require additional `requireAdmin` middleware
- Refresh tokens are HTTP-only cookies with `SameSite=Strict`

## Input Validation

All incoming API request bodies are validated using a schema validation library (Zod or Joi). Invalid requests are rejected with `400 Bad Request`.

## Rate Limiting

API rate limiting is applied globally and per-endpoint:
- Default: **100 req/min** per IP
- Auth endpoints: **10 req/min** per IP

## CORS

CORS is configured to only allow requests from the official frontend domain. See [cors.md](./cors.md).

## Secrets Management

All secrets (JWT, API keys, contract keys) are stored as environment variables and never committed to source control.

## Webhook Validation

All incoming webhooks (GitHub, Sumsub) are validated via HMAC-SHA256 signature verification.

## Dependency Scanning

Dependencies are scanned for known vulnerabilities in CI using `npm audit`. See [security-ci.md](./security-ci.md).

## Related Files

- [cors.md](./cors.md)
- [security-ci.md](./security-ci.md)
- [privacy-logging.md](./privacy-logging.md)
- [SECURITY_INTEGRATION_TESTS.md](./SECURITY_INTEGRATION_TESTS.md)
- [auth.md](./auth.md)

## TODO

- [ ] Document penetration testing schedule
- [ ] Add CSP headers documentation
- [ ] Document incident response plan
