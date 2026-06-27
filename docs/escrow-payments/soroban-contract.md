# Soroban Contract

## Overview

DealVault's escrow system is powered by a Soroban smart contract deployed on the Stellar network. The contract (`VaultContract`) manages USDC locking, release, refunds, and dispute freezing for all bounty issues.

## Contract Language & Framework

- **Language**: Rust
- **Framework**: Soroban SDK
- **Network**: Stellar Testnet / Mainnet

## Contract Location

```
contracts/
├── src/
│   └── lib.rs       # VaultContract implementation
└── Cargo.toml
```

## Key Concepts

### Vault

Each funded issue has a logical "vault" within the contract keyed by `(issue_id, maintainer_address)`. The vault holds the USDC balance and tracks the current state.

### State Machine

```
OPEN → FUNDED → ASSIGNED → IN_REVIEW → COMPLETED
                                      → DISPUTED
                                      → REFUNDED
```

## Contract ID

The contract is deployed and the `CONTRACT_ID` is stored as an environment variable. The ID differs between testnet and mainnet.

## Related Files

- [`contracts/src/lib.rs`](../contracts/src/lib.rs)
- [contract-functions.md](./contract-functions.md)
- [contract-deployment.md](./contract-deployment.md)
- [VAULT_API.md](./VAULT_API.md)
- [escrow-system.md](./escrow-system.md)

## TODO

- [ ] Document contract initialization parameters
- [ ] Add contract upgrade/migration strategy
- [ ] Document admin key management for contract calls
