# Campaign Budget

## Overview

This document covers how campaign budgets are managed, allocated to issues, and tracked throughout the campaign lifecycle.

## Budget Concepts

| Term | Description |
|---|---|
| Total Budget | Initial USDC deposited into the campaign vault |
| Allocated | USDC reserved for specific funded issues |
| Unallocated | Remaining USDC available to fund new issues |
| Released | USDC paid out to contributors |
| Locked | USDC in active escrow (assigned to funded issues) |

## Budget Flow

```
Campaign Deposit
  → Unallocated Pool
    → Issue Allocation (locked in vault)
      → Payout to contributor (after approval)
        OR
      → Rollover/refund to campaign pool (on cancellation)
```

## Budget Tracking API

```
GET /api/v1/campaigns/:id/budget
Response:
{
  total: 5000,
  allocated: 3200,
  released: 1500,
  locked: 1700,
  available: 1800
}
```

## Over-Allocation Prevention

The backend prevents maintainers from allocating more USDC than the unallocated balance. Attempting to do so returns a `400 Insufficient Campaign Balance` error.

## Related Files

- [`backend/src/services/campaignService.ts`](../backend/src/services/campaignService.ts)
- [campaigns.md](./campaigns.md)
- [financials.md](./financials.md)

## TODO

- [ ] Document campaign top-up flow (adding more USDC)
- [ ] Add budget visualization in the maintainer dashboard docs
- [ ] Document what happens to allocated funds if a campaign is paused
