# CORS Configuration

## Overview

DealVault's API enforces Cross-Origin Resource Sharing (CORS) policies to control which origins can make requests to the backend.

## Allowed Origins

| Environment | Allowed Origins |
|---|---|
| Development | `http://localhost:3000` |
| Staging | `https://staging.dealvault.io` |
| Production | `https://dealvault.io`, `https://www.dealvault.io` |

Origins are configured via the `ALLOWED_ORIGINS` environment variable (comma-separated list).

## Configuration

```typescript
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,       // Allow cookies (for refresh token)
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
```

## Credentials

`credentials: true` is required because refresh tokens are sent as HTTP-only cookies. The frontend must include `credentials: 'include'` in fetch requests.

## Preflight Requests

All `OPTIONS` preflight requests are handled automatically by the `cors` middleware.

## Related Files

- [`backend/src/config/cors.ts`](../backend/src/config/cors.ts)
- [security.md](./security.md)
- [environment-variables.md](./environment-variables.md)

## TODO

- [ ] Document CORS policy for the WebSocket server
- [ ] Add CORS tests to the security test suite
- [ ] Document handling of mobile app origins (if applicable)
