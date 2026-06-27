# Admin Authentication

## Overview

Admin API routes are protected by both JWT authentication and an admin role check. This document covers how admin authentication works and how it differs from regular user auth.

## Admin Auth Flow

1. Admin logs in with GitHub (same as regular users)
2. Their JWT payload includes `role: "admin"`
3. Protected admin routes check for this role via `requireAdmin` middleware

## Middleware

```typescript
// requireAdmin middleware
export const requireAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Forbidden' });
  }
  next();
};
```

## Route Protection

All `/api/v1/admin/*` routes require:
1. `authenticateToken` — valid JWT
2. `requireAdmin` — user role must be `admin`

## Admin Assignment

Admin roles are assigned directly in the database. There is no in-app mechanism for a user to self-elevate to admin.

```sql
UPDATE users SET role = 'admin' WHERE id = 'user_uuid';
```

## Related Files

- [`backend/src/middleware/auth.ts`](../backend/src/middleware/auth.ts)
- [`backend/src/middleware/authorize.ts`](../backend/src/middleware/authorize.ts)
- [admin-overview.md](./admin-overview.md)
- [roles.md](./roles.md)

## TODO

- [ ] Document admin session timeout policy
- [ ] Add 2FA requirement for admin accounts
- [ ] Document admin audit logging (who accessed what)
