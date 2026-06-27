# Self Funding

## Overview

Self-funding allows a maintainer to fund individual GitHub issues directly from their Stellar wallet, without requiring a campaign. This is suitable for one-off bounties.

## Self-Funding Flow

1. Maintainer selects an issue in the DealVault dashboard
2. Chooses "Self-Fund" and enters a USDC amount
3. Frontend prompts wallet signature via Freighter
4. Maintainer signs the transaction
5. USDC is sent to and locked in the Soroban vault contract
6. Issue is marked as `funded` and becomes open for applications

## Comparison: Self-Fund vs Campaign

| Feature | Self-Fund | Campaign |
|---|---|---|
| Requires upfront campaign deposit | No | Yes |
| Can fund multiple issues at once | No | Yes |
| Reusable budget pool | No | Yes |
| Best for | One-off bounties | Ongoing programs |

## Escrow Behavior

Self-funded USDC is locked in the vault contract the same way campaign-funded bounties are. The payment release flow is identical.

## Related Files

- [funding-types.md](./funding-types.md)
- [escrow-system.md](./escrow-system.md)
- [wallet-connection.md](./wallet-connection.md)
- [soroban-contract.md](./soroban-contract.md)

## TODO

- [ ] Document what happens if the self-fund transaction fails
- [ ] Add UI flow screenshots
- [ ] Document refund mechanism for self-funded issues
