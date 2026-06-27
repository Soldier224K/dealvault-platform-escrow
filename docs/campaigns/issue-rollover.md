# Issue Rollover

## Overview

Issue rollover is the process by which unspent bounty funds from a cancelled or expired funded issue are returned to the campaign pool (or the maintainer's wallet for self-funded issues).

## When Rollover Occurs

- An issue is cancelled by the maintainer
- A funded issue's GitHub issue is closed without assignment
- A campaign expires with active but unassigned funded issues

## Rollover Behavior

### Campaign-Funded Issues

On cancellation, the allocated USDC is:
1. Released from the Soroban escrow vault
2. Returned to the campaign's unallocated balance
3. Available for reallocation to other issues

### Self-Funded Issues

On cancellation, the USDC is:
1. Released from the escrow vault
2. Returned to the maintainer's Stellar wallet

## Rollover vs. Refund

| Scenario | Funds Go To |
|---|---|
| Campaign-funded issue cancelled | Campaign pool |
| Self-funded issue cancelled | Maintainer wallet |
| Campaign expired (unspent) | Maintainer wallet |

## Related Files

- [`backend/src/services/rolloverService.ts`](../backend/src/services/rolloverService.ts)
- [campaigns.md](./campaigns.md)
- [campaign-flow.md](./campaign-flow.md)
- [soroban-contract.md](./soroban-contract.md)

## TODO

- [ ] Document rollover timing (immediate vs. batched)
- [ ] Add gas/fee implications of rollover transactions
- [ ] Document partial rollover for split-funded issues
