# Admin — Campaigns Management

## Overview

Admins have read and management access to all campaigns across the platform. This document covers admin capabilities for campaign monitoring and intervention.

## Admin Campaign Capabilities

- View all campaigns across all maintainers
- Monitor campaign budget and payout status
- Pause or terminate a campaign (e.g., for policy violations)
- View all issues within a campaign and their statuses

## Campaign List API

```
GET /api/v1/admin/campaigns
Query params: status, maintainerId, repositoryId, page, limit
```

## Campaign Detail API

```
GET /api/v1/admin/campaigns/:id
```

Returns full campaign data including:
- Budget breakdown (allocated, released, available)
- All funded issues and their states
- Maintainer details
- Transaction history

## Campaign Intervention

```
PATCH /api/v1/admin/campaigns/:id/pause
PATCH /api/v1/admin/campaigns/:id/terminate
```

Terminating a campaign triggers rollover of unallocated funds.

## Related Files

- [`backend/src/routes/admin/campaigns.ts`](../backend/src/routes/admin/campaigns.ts)
- [campaigns.md](./campaigns.md)
- [campaign-budget.md](./campaign-budget.md)
- [admin-overview.md](./admin-overview.md)

## TODO

- [ ] Document admin campaign reporting/export
- [ ] Add campaign flagging for review
- [ ] Document notifications sent to maintainer when campaign is paused by admin
