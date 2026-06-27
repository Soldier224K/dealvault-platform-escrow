# Campaign Flow

## Overview

This document walks through the end-to-end lifecycle of a campaign from creation to completion.

## Campaign States

| State | Description |
|---|---|
| `active` | Campaign is live; issues can be funded |
| `paused` | Temporarily halted; no new issue allocations |
| `completed` | All budget used or campaign manually closed |
| `expired` | `expiresAt` date passed |

## Step-by-Step Flow

### 1. Campaign Creation

```
POST /api/v1/campaigns
Body: { name, description, repositoryId, totalBudget, expiresAt? }
```

### 2. USDC Deposit

Maintainer deposits USDC into the campaign vault via wallet signature. The Soroban contract records the deposit.

### 3. Issue Allocation

```
POST /api/v1/issues/:id/fund
Body: { campaignId, amount }
```

### 4. Contributor Work & Approval

Standard bounty flow. On work approval, funds are released from escrow to the contributor.

### 5. Campaign Completion

Campaign is marked `completed` when:
- Maintainer manually closes it
- `expiresAt` is reached
- Budget is fully used

### 6. Unspent Funds

Any remaining unallocated USDC is returned to the maintainer's wallet.

## Related Files

- [campaigns.md](./campaigns.md)
- [campaign-budget.md](./campaign-budget.md)
- [issue-rollover.md](./issue-rollover.md)
- [escrow-system.md](./escrow-system.md)

## TODO

- [ ] Document campaign state transition triggers
- [ ] Add sequence diagram for the full campaign lifecycle
- [ ] Document campaign close with active (in-progress) issues
