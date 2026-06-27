# Escrow System

## Overview

DealVault uses a smart contract-based escrow system built on the Stellar blockchain with Soroban smart contracts. When an issue is funded, USDC is locked in an on-chain vault and only released when the maintainer explicitly approves the contributor's work.

## Why Escrow?

Escrow ensures that:
- Contributors are confident they will be paid once work is approved
- Maintainers cannot renege on payment after work is completed
- Funds are held trustlessly by a smart contract, not by DealVault

## Escrow Lifecycle

```
FUNDED → ASSIGNED → IN_REVIEW → COMPLETED (funds released)
                                         OR
                              → DISPUTED (funds frozen)
                                         OR
                              → CANCELLED (funds refunded)
```

## Contract Operations

| Operation | Trigger | Description |
|---|---|---|
| `lock_funds` | Issue funded | USDC transferred from maintainer to vault |
| `release_funds` | Work approved | USDC transferred from vault to contributor |
| `refund` | Issue cancelled | USDC returned to maintainer/campaign |
| `freeze` | Dispute raised | Funds frozen pending resolution |

## USDC Asset

Escrow is denominated in **USDC** on the Stellar network. The specific USDC asset contract ID varies between testnet and mainnet.

## Related Files

- [soroban-contract.md](./soroban-contract.md)
- [contract-functions.md](./contract-functions.md)
- [usdc-payments.md](./usdc-payments.md)
- [vault-state-machine.md](./vault-state-machine.md)
- [VAULT_API.md](./VAULT_API.md)

## TODO

- [ ] Add on-chain audit trail documentation
- [ ] Document multi-sig or admin override scenarios
- [ ] Add escrow security model and trust assumptions
