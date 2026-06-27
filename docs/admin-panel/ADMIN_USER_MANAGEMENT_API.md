# Admin User Management API

## Overview

This document is the complete API reference for admin-level user management endpoints. These endpoints require the `admin` role.

## Base URL

All endpoints are prefixed with: `/api/v1/admin/users`

## Endpoints

### List Users

```
GET /api/v1/admin/users
Query: page, limit, role, kycStatus, search
```

**Response**: Paginated list of user objects.

---

### Get User

```
GET /api/v1/admin/users/:id
```

**Response**: Full user object including KYC status, wallet address, reputation, and recent activity.

---

### Update User Role

```
PATCH /api/v1/admin/users/:id/role
Body: { role: "maintainer" | "contributor" | "admin" }
```

---

### Suspend User

```
PATCH /api/v1/admin/users/:id/suspend
Body: { reason: "Violated terms of service" }
```

---

### Reinstate User

```
PATCH /api/v1/admin/users/:id/reinstate
```

---

### Override KYC Status

```
PATCH /api/v1/admin/users/:id/kyc
Body: { status: "approved" | "rejected", note: "Manual review override" }
```

---

### View User Audit Log

```
GET /api/v1/admin/users/:id/audit
Query: from, to, action
```

## Related Files

- [`backend/src/routes/admin/users.ts`](../backend/src/routes/admin/users.ts)
- [admin-overview.md](./admin-overview.md)
- [roles.md](./roles.md)
- [kyc-verification.md](./kyc-verification.md)

## TODO

- [ ] Add user deletion endpoint documentation
- [ ] Document response schemas for each endpoint
- [ ] Add rate limiting notes for admin endpoints
