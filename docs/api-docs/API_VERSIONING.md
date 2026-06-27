# API Versioning

## Overview

DealVault uses URL-based API versioning to maintain backward compatibility as the API evolves.

## Version Format

All API endpoints are prefixed with `/api/v{N}/`:

```
/api/v1/issues
/api/v1/users/me
/api/v2/issues  ← future version
```

## Current Version

**Current stable version**: `v1`

## Versioning Policy

- New breaking changes introduce a new version (e.g., `v2`)
- Non-breaking additions (new fields, new endpoints) are added to the current version
- Old versions are supported for a minimum of **6 months** after a new version is released
- Deprecation notices are communicated via API response headers: `Deprecation: true`

## Version Lifecycle

| Status | Description |
|---|---|
| `current` | Actively supported; default for all clients |
| `deprecated` | Still functional but scheduled for removal |
| `sunset` | No longer available; returns `410 Gone` |

## Client Recommendations

- Always specify the version explicitly in your requests
- Subscribe to the changelog to learn about new versions

## Related Files

- [API_PATTERNS.md](./API_PATTERNS.md)
- [api-keys.md](./api-keys.md)
- [openapi.yaml](./openapi.yaml)

## TODO

- [ ] Document `Sunset` header usage for deprecated versions
- [ ] Add changelog file for API version history
- [ ] Document migration guide from v1 → v2 when applicable
