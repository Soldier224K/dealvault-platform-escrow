# API Keys

## Overview

DealVault supports API key authentication for programmatic integrations and third-party tool access. This document covers API key generation, scopes, and usage.

## Use Cases

- CI/CD systems that need to interact with the DealVault API
- Third-party tools and integrations
- Webhooks consumers that need to verify payloads

## Generating an API Key

```
POST /api/v1/users/me/api-keys
Body: { name: "My CI Integration", scopes: ["read:issues", "write:submissions"] }
```

**Response**:
```json
{
  "id": "key_abc123",
  "key": "dvk_live_xxxx...xxxx",
  "name": "My CI Integration",
  "scopes": ["read:issues", "write:submissions"],
  "createdAt": "2026-06-01T00:00:00Z"
}
```

> ⚠️ The full API key is only shown once at creation time.

## Using an API Key

Include in the `Authorization` header:

```
Authorization: ApiKey dvk_live_xxxx...xxxx
```

## Available Scopes

| Scope | Description |
|---|---|
| `read:issues` | Read issue and bounty data |
| `write:submissions` | Submit work |
| `read:campaigns` | Read campaign data |
| `admin:*` | Admin operations (restricted) |

## Key Rotation & Revocation

```
DELETE /api/v1/users/me/api-keys/:id
```

## Related Files

- [API_PATTERNS.md](./API_PATTERNS.md)
- [auth.md](./auth.md)

## TODO

- [ ] Document rate limits per API key
- [ ] Add key expiry support
- [ ] Document key usage analytics
