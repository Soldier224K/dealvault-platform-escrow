# Admin Overview

## Overview

The DealVault admin panel is an internal tool for the DealVault team. Admins can manage users, approve repository submissions, handle disputes, monitor campaigns, and view audit logs.

## Access

Admin access is granted by setting a user's role to `admin` in the database. There is no self-registration for admin accounts.

Admin routes are prefixed with `/api/v1/admin/` and protected by the `requireAdmin` middleware.

## Admin Capabilities

| Feature | Description |
|---|---|
| User Management | View, suspend, and role-manage users |
| Repository Approval | Review and approve/reject repo submissions |
| Campaign Monitoring | View all active campaigns and their financials |
| Dispute Resolution | Review disputes, view evidence, and release/freeze funds |
| Audit Logs | Search and export the full audit trail |
| KYC Override | Manually approve/reject KYC for specific users |
| Feature Flags | Toggle platform features on/off |

## Related Files

- [admin-auth.md](./admin-auth.md)
- [admin-submissions.md](./admin-submissions.md)
- [admin-campaigns.md](./admin-campaigns.md)
- [admin-disputes.md](./admin-disputes.md)
- [audit-logging.md](./audit-logging.md)
- [ADMIN_USER_MANAGEMENT_API.md](./ADMIN_USER_MANAGEMENT_API.md)

## TODO

- [ ] Add admin dashboard screenshots
- [ ] Document admin activity notifications
- [ ] Document IP allowlisting for admin routes
