# Contract Deployment

## Overview

This document covers how to build, deploy, and verify the DealVault Soroban vault contract on Stellar testnet and mainnet.

## Prerequisites

- Rust with `wasm32-unknown-unknown` target
- Stellar CLI (`stellar`)
- A funded Stellar account for deployment

## Build

```bash
cd contracts
cargo build --target wasm32-unknown-unknown --release
```

The compiled WASM is output to:
```
target/wasm32-unknown-unknown/release/vault_contract.wasm
```

## Deploy to Testnet

```bash
stellar contract deploy \
  --wasm target/wasm32-unknown-unknown/release/vault_contract.wasm \
  --source-account <YOUR_SECRET_KEY> \
  --network testnet
```

This returns a `CONTRACT_ID`. Save it and set it as `CONTRACT_ID` in your `.env`.

## Initialize the Contract

```bash
stellar contract invoke \
  --id <CONTRACT_ID> \
  --source <YOUR_SECRET_KEY> \
  --network testnet \
  -- initialize \
  --admin <ADMIN_ADDRESS> \
  --usdc_token <USDC_CONTRACT_ID>
```

## Deploy to Mainnet

Same as testnet but use `--network mainnet` and a funded mainnet account.

## Related Files

- [`contracts/Cargo.toml`](../contracts/Cargo.toml)
- [`contracts/src/lib.rs`](../contracts/src/lib.rs)
- [contract-overview.md](./contract-overview.md)
- [contract-testing.md](./contract-testing.md)

## TODO

- [ ] Add GitHub Actions workflow for automated contract deployment
- [ ] Document mainnet deployment checklist
- [ ] Add contract upgrade procedure
