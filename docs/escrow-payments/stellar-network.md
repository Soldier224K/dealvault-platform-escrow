# Stellar Network

## Overview

DealVault is built on the Stellar blockchain network. This document covers how the platform interacts with Stellar, including Horizon API usage, network selection, and transaction submission.

## Networks

| Network | Horizon URL | Passphrase |
|---|---|---|
| Testnet | `https://horizon-testnet.stellar.org` | `Test SDF Network ; September 2015` |
| Mainnet | `https://horizon.stellar.org` | `Public Global Stellar Network ; September 2015` |

The active network is controlled by `STELLAR_NETWORK` environment variable.

## Horizon API

The backend uses the Stellar SDK to communicate with Horizon for:
- Submitting signed transactions
- Querying account balances and trustlines
- Streaming transaction events

## Soroban RPC

For smart contract interactions, the backend uses the Soroban RPC endpoint:
- Testnet: `https://soroban-testnet.stellar.org`
- Mainnet: `https://soroban.stellar.org`

## Transaction Submission

All transactions are built server-side, signed by the relevant party (via Freighter on the frontend), and submitted to Horizon.

## Related Files

- [`backend/src/services/stellarService.ts`](../backend/src/services/stellarService.ts)
- [STELLAR_SDK_INTEGRATION.md](./STELLAR_SDK_INTEGRATION.md)
- [usdc-payments.md](./usdc-payments.md)
- [soroban-contract.md](./soroban-contract.md)
- [stellar-horizon-events.md](./stellar-horizon-events.md)

## TODO

- [ ] Document XLM reserve requirements for accounts
- [ ] Add network fee (stroop) estimation documentation
- [ ] Document failover strategy if Horizon is unavailable
