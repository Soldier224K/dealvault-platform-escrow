# Audit Logging

## Overview

DealVault maintains a comprehensive audit log of all significant actions performed by users, admins, and the system. This document covers what is logged, the log schema, and how to query logs.

## What Is Logged

| Category | Examples |
|---|---|
| Authentication | Login, logout, token refresh |
| User Management | Role changes, KYC status updates, wallet linking |
| Repository | Submission, approval, rejection |
| Issues | Funding, assignment, cancellation |
| Payouts | Fund release, refund, fee deduction |
| Disputes | Dispute raised, resolved |
| Admin Actions | All admin panel actions |
| Contract Calls | On-chain transaction hashes and results |

## Log Schema

```typescript
interface AuditLog {
  id: string;
  timestamp: Date;
  actorId: string;        // User who performed the action
  actorRole: string;      // Role at time of action
  action: string;         // e.g., "ISSUE_FUNDED", "DISPUTE_RESOLVED"
  resourceType: string;   // e.g., "issue", "user", "campaign"
  resourceId: string;
  metadata: Record<string, any>; // Additional context
  ipAddress: string;
}
```

## Log Retention

Audit logs are retained for **2 years** by default.

## Related Files

- [`backend/src/services/auditService.ts`](../backend/src/services/auditService.ts)
- [`backend/src/models/auditLog.ts`](../backend/src/models/auditLog.ts)
- [audit-logs.md](./audit-logs.md)
- [privacy-logging.md](./privacy-logging.md)

## TODO

- [ ] Document log export (CSV/JSON) for compliance
- [ ] Add log search API documentation
- [ ] Document PII masking in audit logs
