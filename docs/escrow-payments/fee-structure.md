# Fee Structure

## Overview

DealVault charges a platform fee on each successful bounty payout. This document explains the fee model, how fees are calculated, and how they are deducted.

## Platform Fee

| Fee Type | Rate | Applied To |
|---|---|---|
| Platform fee | **5%** of bounty amount | Every payout |

> Note: The exact fee percentage is configurable and may change. Always refer to the live platform fee displayed in the UI.

## Fee Calculation Example

| Bounty Amount | Platform Fee (5%) | Contributor Receives |
|---|---|---|
| $100 USDC | $5 USDC | $95 USDC |
| $500 USDC | $25 USDC | $475 USDC |
| $1000 USDC | $50 USDC | $950 USDC |

## Fee Collection

Fees are deducted at payout time when the Soroban contract releases funds. The fee amount is transferred to the DealVault treasury Stellar address.

## Treasury Address

The treasury Stellar public key is configured as an environment variable: `DEALVAULT_TREASURY_ADDRESS`.

## Related Files

- [`backend/src/services/payoutService.ts`](../backend/src/services/payoutService.ts)
- [escrow-system.md](./escrow-system.md)
- [financials.md](./financials.md)
- [usdc-payments.md](./usdc-payments.md)

## TODO

- [ ] Document fee display in the UI before confirmation
- [ ] Add bulk payout discount tiers if applicable
- [ ] Document the treasury address management process
