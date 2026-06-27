# Roles

## Overview

DealVault has a simple role-based access control (RBAC) system with three main roles. Roles determine what actions a user can perform and which API routes they can access.

## Role Definitions

| Role | Description |
|---|---|
| `contributor` | Default role. Can browse issues, apply to work, submit PRs, and receive payments. |
| `maintainer` | Can register repositories, create campaigns, fund issues, and review contributor work. |
| `admin` | Internal DealVault team. Can manage all users, approve repos, handle disputes, and view audit logs. |

## Role Assignment

- New users are assigned `contributor` by default on first login
- Upgrading to `maintainer` requires submitting a request that an admin approves
- `admin` role is assigned manually by existing admins

## Permission Matrix

| Action | Contributor | Maintainer | Admin |
|---|---|---|---|
| Browse issues | ✅ | ✅ | ✅ |
| Apply to issues | ✅ | ❌ | ❌ |
| Register repository | ❌ | ✅ | ✅ |
| Create campaigns | ❌ | ✅ | ✅ |
| Approve work | ❌ | ✅ | ✅ |
| Manage users | ❌ | ❌ | ✅ |
| View audit logs | ❌ | ❌ | ✅ |
| Handle disputes | ❌ | ❌ | ✅ |

## Related Files

- [`backend/src/middleware/authorize.ts`](../backend/src/middleware/authorize.ts)
- [`backend/src/models/user.ts`](../backend/src/models/user.ts)
- [users.md](./users.md)
- [admin-overview.md](./admin-overview.md)

## TODO

- [ ] Document role upgrade request flow
- [ ] Add middleware usage examples per route
- [ ] Consider sub-roles or permissions extensions
