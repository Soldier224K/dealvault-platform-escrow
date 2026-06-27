# Campaigns

## Overview

Campaigns are funding pools created by maintainers to manage bounty budgets across multiple issues in a repository. A campaign allows a maintainer to deposit USDC once and allocate it to individual issues over time.

## Campaign Fields

| Field | Description |
|---|---|
| `name` | Campaign display name |
| `description` | Purpose and goals of the campaign |
| `repositoryId` | The associated repository |
| `totalBudget` | Total USDC deposited |
| `allocatedAmount` | USDC assigned to issues |
| `remainingBalance` | Unallocated USDC |
| `status` | `active`, `paused`, `completed`, `expired` |
| `expiresAt` | Optional campaign end date |

## Campaign Lifecycle

1. Maintainer creates a campaign with a budget
2. USDC is deposited into the campaign's on-chain vault
3. Maintainer allocates amounts to individual issues
4. As work is completed, USDC flows from campaign → issue vault → contributor
5. Campaign ends when budget is exhausted or `expiresAt` is reached

## Related Files

- [`backend/src/routes/campaigns.ts`](../backend/src/routes/campaigns.ts)
- [`backend/src/services/campaignService.ts`](../backend/src/services/campaignService.ts)
- [campaign-budget.md](./campaign-budget.md)
- [campaign-flow.md](./campaign-flow.md)
- [issue-rollover.md](./issue-rollover.md)
- [funding-types.md](./funding-types.md)

## TODO

- [ ] Document campaign pause and resume behavior
- [ ] Add campaign top-up flow
- [ ] Document campaign expiry and refund of unused funds
