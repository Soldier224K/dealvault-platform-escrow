# Financials

## Overview

This document covers the financial reporting and tracking features of DealVault, including how platform fees, payouts, and campaign budgets are tracked and surfaced to users.

## Maintainer Financials

Maintainers can view:
- Total USDC deposited across campaigns
- USDC currently locked in escrow
- USDC paid out to contributors
- Platform fees deducted
- Remaining unallocated campaign budget

## Contributor Financials

Contributors can view:
- Total USDC earned (all time)
- Earnings by time period
- Per-issue breakdown
- Pending payouts (in-review issues)

## Admin Financials

Admins can view:
- Total platform fee revenue collected
- Treasury wallet balance
- Volume metrics (monthly USDC transacted)

## Reporting API

```
GET /api/v1/users/me/financials
GET /api/v1/campaigns/:id/financials
GET /api/v1/admin/financials (admin only)
```

## Related Files

- [`backend/src/routes/financials.ts`](../backend/src/routes/financials.ts)
- [fee-structure.md](./fee-structure.md)
- [campaign-budget.md](./campaign-budget.md)
- [escrow-system.md](./escrow-system.md)

## TODO

- [ ] Add CSV export for financial reports
- [ ] Document tax reporting considerations
- [ ] Add financial dashboard screenshots
