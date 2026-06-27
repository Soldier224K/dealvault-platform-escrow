# Contract Overview

## Overview

This document provides a high-level overview of the DealVault smart contract system built on Stellar's Soroban platform.

## Contract Architecture

DealVault uses a single primary contract — the **VaultContract** — which manages all escrow vaults for every funded issue on the platform.

## Design Principles

- **Trustless**: Funds are held by the contract, not by DealVault operators
- **Atomic**: Fund release and fee deduction happen in a single transaction
- **Minimal**: The contract only manages fund locking/release; business logic lives in the backend
- **Auditable**: All state changes are recorded on-chain

## Contract Interactions

| Actor | Interaction |
|---|---|
| Maintainer | Calls `lock_funds` to fund an issue |
| Backend (admin key) | Calls `release_funds`, `refund`, `freeze` |
| Anyone | Calls `get_vault` to read vault state |

## Security Model

The contract uses Soroban's `require_auth` to ensure only authorized parties can call sensitive functions. The DealVault backend signs contract invocations with an admin keypair.

## Related Files

- [soroban-contract.md](./soroban-contract.md)
- [contract-functions.md](./contract-functions.md)
- [contract-deployment.md](./contract-deployment.md)
- [VAULT_API.md](./VAULT_API.md)
- [vault-state-machine.md](./vault-state-machine.md)

## TODO

- [ ] Add multi-contract architecture if additional contracts are added
- [ ] Document contract versioning strategy
- [ ] Add contract audit report reference
