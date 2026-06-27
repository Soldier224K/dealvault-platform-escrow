# Issue Management

## Overview

This document covers how maintainers manage GitHub issues within DealVault, including syncing, labeling, funding, and tracking issue status throughout the bounty lifecycle.

## Issue States

| State | Description |
|---|---|
| `draft` | Issue created on GitHub but not yet funded |
| `funded` | USDC locked in escrow; open for applications |
| `assigned` | A contributor has been selected |
| `in_review` | Contributor has submitted work |
| `completed` | Work approved, payment released |
| `cancelled` | Issue closed without a payout |
| `disputed` | A dispute has been raised |

## Issue Sync

Issues are synced from GitHub via:
- GitHub webhooks (real-time)
- Periodic polling as a fallback

When a GitHub issue is closed or deleted, the DealVault record is updated accordingly.

## Funding an Issue

1. Maintainer goes to "My Issues" in the dashboard
2. Selects a synced GitHub issue
3. Assigns a bounty amount
4. Approves the USDC transfer from their wallet/campaign

## Related Files

- [`backend/src/routes/issues.ts`](../backend/src/routes/issues.ts)
- [`backend/src/services/issueService.ts`](../backend/src/services/issueService.ts)
- [github-issue-sync.md](./github-issue-sync.md)
- [issue-complexity.md](./issue-complexity.md)
- [applicant-review.md](./applicant-review.md)

## TODO

- [ ] Document issue complexity rating assignment
- [ ] Add state machine diagram for issue lifecycle
- [ ] Document issue cancellation and refund logic
