# Vault API Reference

## Overview

This document is the complete API reference for the DealVault Soroban `VaultContract`. It covers all callable contract functions, their parameters, return values, and error codes.

## Contract Interface

### `initialize`

**Description**: One-time contract setup.

**Parameters**:
| Parameter | Type | Description |
|---|---|---|
| `admin` | `Address` | Admin keypair address |
| `usdc_token` | `Address` | USDC token contract address |

**Errors**: `AlreadyInitialized`

---

### `lock_funds`

**Description**: Locks USDC into escrow for an issue.

**Parameters**:
| Parameter | Type | Description |
|---|---|---|
| `issue_id` | `String` | Unique identifier for the issue |
| `maintainer` | `Address` | Maintainer's Stellar address |
| `contributor` | `Address` | Assigned contributor's address |
| `amount` | `i128` | USDC amount (in stroops) |

**Returns**: `VaultData`

**Errors**: `VaultAlreadyExists`, `InsufficientBalance`, `ZeroAmount`

---

### `release_funds`

**Description**: Releases funds to the contributor.

**Parameters**:
| Parameter | Type | Description |
|---|---|---|
| `issue_id` | `String` | Unique identifier for the issue |
| `caller` | `Address` | Must be maintainer or admin |

**Returns**: `()` (void)

**Errors**: `Unauthorized`, `VaultNotFound`, `InvalidState`

---

### `refund`

**Description**: Returns funds to the maintainer.

**Parameters**:
| Parameter | Type | Description |
|---|---|---|
| `issue_id` | `String` | Unique identifier for the issue |
| `caller` | `Address` | Must be maintainer or admin |

**Returns**: `()` (void)

**Errors**: `Unauthorized`, `VaultNotFound`, `InvalidState`

---

### `freeze`

**Description**: Freezes vault pending dispute resolution.

**Parameters**:
| Parameter | Type | Description |
|---|---|---|
| `issue_id` | `String` | Issue ID |
| `caller` | `Address` | Must be admin |

**Errors**: `Unauthorized`, `VaultNotFound`

---

### `get_vault`

**Description**: Reads vault state.

**Parameters**:
| Parameter | Type | Description |
|---|---|---|
| `issue_id` | `String` | Issue ID |

**Returns**: `VaultData`

```rust
struct VaultData {
    maintainer: Address,
    contributor: Address,
    amount: i128,
    state: VaultState,
}
```

## Related Files

- [contract-functions.md](./contract-functions.md)
- [soroban-contract.md](./soroban-contract.md)
- [vault-state-machine.md](./vault-state-machine.md)

## TODO

- [ ] Add event emission reference for each function
- [ ] Document XDR encoding for off-chain parsing
- [ ] Add example invocations using Stellar CLI
