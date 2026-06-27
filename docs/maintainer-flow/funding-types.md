# Funding Types

## Overview

DealVault supports multiple funding models for bounty issues. This document explains each funding type, when to use it, and how the escrow mechanics differ.

## Funding Types

### 1. Campaign-Funded

Issues are funded from a campaign budget. The maintainer creates a campaign, deposits USDC into it, and allocates amounts to individual issues. The campaign pool backs the escrow.

### 2. Self-Funded

The maintainer funds individual issues directly from their wallet without a campaign. See [self-funding.md](./self-funding.md) for details.

### 3. Community-Funded (Planned)

Third parties (sponsors) can contribute to an issue's bounty pool. Not yet implemented.

## Funding Flow

```
Maintainer creates/selects campaign
  → Allocates USDC to issue
    → Backend calls Soroban contract to lock funds
      → Issue marked as "funded"
        → Contributors can apply
```

## Minimum Funding Amount

Minimum issue bounty: **$10 USDC** (configurable via platform settings).

## Fee Deduction

A platform fee is deducted from the bounty amount at payout time. See [fee-structure.md](./fee-structure.md).

## Related Files

- [`backend/src/services/fundingService.ts`](../backend/src/services/fundingService.ts)
- [campaigns.md](./campaigns.md)
- [self-funding.md](./self-funding.md)
- [escrow-system.md](./escrow-system.md)
- [fee-structure.md](./fee-structure.md)

## TODO

- [ ] Document community funding model (if/when implemented)
- [ ] Document partial funding and top-up flows
- [ ] Add minimum and maximum bounty limits
