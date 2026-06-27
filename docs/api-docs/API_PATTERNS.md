# API Patterns

## Overview

This document describes the standard patterns, conventions, and structure used across the DealVault REST API.

## Base URL

```
https://api.dealvault.io/api/v1
```

For local development:
```
http://localhost:3001/api/v1
```

## Request Format

- All requests use JSON bodies (`Content-Type: application/json`)
- Authentication via `Authorization: Bearer <access_token>`

## Response Format

All responses follow this structure:

### Success

```json
{
  "success": true,
  "data": { ... },
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 143
  }
}
```

### Error

```json
{
  "success": false,
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Invalid or expired token"
  }
}
```

## HTTP Status Codes

| Code | Usage |
|---|---|
| `200` | Success |
| `201` | Resource created |
| `400` | Bad request / validation error |
| `401` | Unauthenticated |
| `403` | Unauthorized (wrong role) |
| `404` | Resource not found |
| `409` | Conflict (duplicate) |
| `422` | Unprocessable entity |
| `500` | Internal server error |

## Pagination

All list endpoints support:
```
?page=1&limit=20
```

## Filtering & Sorting

```
?status=funded&sort=created_at:desc
```

## Related Files

- [API_VERSIONING.md](./API_VERSIONING.md)
- [api-keys.md](./api-keys.md)
- [openapi.yaml](./openapi.yaml)

## TODO

- [ ] Document idempotency key header
- [ ] Add rate limiting response headers
- [ ] Document CORS policy for the API
