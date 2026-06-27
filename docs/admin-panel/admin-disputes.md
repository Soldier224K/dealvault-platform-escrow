# Admin — Disputes Management

## Overview

When a contributor disputes a maintainer's decision, the case is escalated to the DealVault admin team for resolution. This document covers the admin dispute handling workflow.

## Dispute Queue

```
GET /api/v1/admin/disputes?status=open
```

Each dispute shows:
- Disputed issue and associated vault
- Contributor and maintainer details
- Evidence submitted by both parties
- Dispute timeline

## Dispute States

| State | Description |
|---|---|
| `open` | Dispute filed; under review |
| `in_review` | Admin actively reviewing |
| `resolved_contributor` | Funds released to contributor |
| `resolved_maintainer` | Funds refunded to maintainer |
| `closed` | Closed without resolution (rare) |

## Admin Resolution Actions

### Release to Contributor

```
POST /api/v1/admin/disputes/:id/resolve
Body: { decision: "contributor", note: "Work was clearly complete" }
```

Calls vault `release_funds` on-chain.

### Refund to Maintainer

```
POST /api/v1/admin/disputes/:id/resolve
Body: { decision: "maintainer", note: "Work did not meet requirements" }
```

Calls vault `refund` on-chain.

## Related Files

- [`backend/src/routes/admin/disputes.ts`](../backend/src/routes/admin/disputes.ts)
- [disputes.md](./disputes.md)
- [dispute-resolution-flow.md](./dispute-resolution-flow.md)
- [evidence-storage.md](./evidence-storage.md)

## TODO

- [ ] Document SLA for dispute resolution (e.g., 5 business days)
- [ ] Add dispute escalation path
- [ ] Document notifications to both parties after resolution
