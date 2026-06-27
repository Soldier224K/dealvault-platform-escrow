# Contract Functions

## Overview

This document provides a reference for all callable functions on the DealVault Soroban vault contract.

## Function Reference

### `initialize`

```rust
fn initialize(env: Env, admin: Address, usdc_token: Address)
```

Initializes the contract with an admin address and the USDC token contract ID. Called once at deployment.

---

### `lock_funds`

```rust
fn lock_funds(env: Env, issue_id: String, maintainer: Address, contributor: Address, amount: i128)
```

Locks USDC into the vault for a specific issue. Transfers from `maintainer` to the contract.

---

### `release_funds`

```rust
fn release_funds(env: Env, issue_id: String, caller: Address)
```

Releases USDC from the vault to the assigned contributor. Caller must be the maintainer or admin.

---

### `refund`

```rust
fn refund(env: Env, issue_id: String, caller: Address)
```

Returns locked USDC to the maintainer. Used when an issue is cancelled.

---

### `freeze`

```rust
fn freeze(env: Env, issue_id: String, caller: Address)
```

Freezes a vault pending dispute resolution. Caller must be admin.

---

### `get_vault`

```rust
fn get_vault(env: Env, issue_id: String) -> VaultData
```

Returns the current vault state for an issue.

## Related Files

- [`contracts/src/lib.rs`](../contracts/src/lib.rs)
- [soroban-contract.md](./soroban-contract.md)
- [VAULT_API.md](./VAULT_API.md)
- [vault-state-machine.md](./vault-state-machine.md)

## TODO

- [ ] Document error codes returned by each function
- [ ] Add input validation rules
- [ ] Document event emissions from each function
