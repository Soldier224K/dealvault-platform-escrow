# Error Handling

## Overview

This document covers the error handling patterns used in the DealVault backend, ensuring consistent error responses and appropriate logging.

## Error Response Format

All API errors return a consistent JSON structure:

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "bountyAmount must be a positive number",
    "details": [
      { "field": "bountyAmount", "issue": "must be > 0" }
    ]
  }
}
```

## Error Codes

| Code | HTTP Status | Description |
|---|---|---|
| `UNAUTHORIZED` | 401 | Missing or invalid token |
| `FORBIDDEN` | 403 | Insufficient permissions |
| `NOT_FOUND` | 404 | Resource does not exist |
| `VALIDATION_ERROR` | 400 | Request body validation failed |
| `CONFLICT` | 409 | Duplicate or conflicting resource |
| `INSUFFICIENT_BALANCE` | 400 | Campaign has insufficient USDC |
| `STELLAR_ERROR` | 502 | Stellar/Soroban transaction failed |
| `KYC_REQUIRED` | 403 | User must complete KYC |
| `INTERNAL_ERROR` | 500 | Unexpected server error |

## Global Error Handler

The Express global error handler catches all unhandled errors:

```typescript
app.use((err, req, res, next) => {
  logger.error(err);
  res.status(err.status || 500).json({
    success: false,
    error: { code: err.code || 'INTERNAL_ERROR', message: err.message }
  });
});
```

## Stellar Error Handling

Stellar transaction failures are caught and translated into `STELLAR_ERROR` responses with the Horizon error code included in `details`.

## Related Files

- [`backend/src/middleware/errorHandler.ts`](../backend/src/middleware/errorHandler.ts)
- [`backend/src/utils/errors.ts`](../backend/src/utils/errors.ts)
- [security.md](./security.md)

## TODO

- [ ] Document error monitoring and alerting (Sentry integration)
- [ ] Add retry logic patterns for transient errors
- [ ] Document client-side error handling expectations
