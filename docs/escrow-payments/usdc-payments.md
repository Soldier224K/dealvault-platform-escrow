# USDC Payments

## Overview

DealVault denominates all bounty payments in **USDC** (USD Coin) on the Stellar network. This document covers how USDC flows through the platform.

## USDC on Stellar

USDC on Stellar is a native asset issued by Centre (Circle). It uses Stellar's asset model rather than ERC-20.

| Network | USDC Asset Code | Issuer Address |
|---|---|---|
| Testnet | `USDC` | `GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5` |
| Mainnet | `USDC` | `GA5ZSEJYB37JRC5AVCIA5MOP4RHTM335X2KGX3IHOJAPP5RE34K4KZVN` |

## Trustlines

Before a user can receive USDC, their Stellar account must have a trustline established for the USDC asset. DealVault checks for this and prompts users to add the trustline via Freighter if missing.

## Payment Flow

1. Maintainer deposits USDC to the escrow vault via a signed Stellar transaction
2. USDC is locked in the Soroban contract
3. On work approval, the contract invokes a Stellar token transfer to the contributor

## Related Files

- [escrow-system.md](./escrow-system.md)
- [stellar-network.md](./stellar-network.md)
- [wallet-connection.md](./wallet-connection.md)
- [fee-structure.md](./fee-structure.md)

## TODO

- [ ] Document minimum trustline balance requirements (XLM reserve)
- [ ] Add USDC testnet faucet instructions for testing
- [ ] Document how payment amounts are displayed (with fee breakdown)
