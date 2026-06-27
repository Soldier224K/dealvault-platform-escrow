# Contract Testing

## Overview

This document covers how to run and write tests for the DealVault Soroban smart contract.

## Test Framework

Soroban contracts are tested using the **Soroban SDK test utilities** and standard Rust `#[test]` functions.

## Running Tests

```bash
cd contracts
cargo test
```

For verbose output:

```bash
cargo test -- --nocapture
```

## Test Structure

```
contracts/
└── src/
    └── lib.rs        # Contract + unit tests (in #[cfg(test)] module)
    └── test.rs       # Integration-style tests
```

## Test Scenarios

| Test | Description |
|---|---|
| `test_lock_funds` | Verify USDC is correctly locked on issue funding |
| `test_release_funds` | Verify payout reaches the contributor |
| `test_refund` | Verify funds return to maintainer on cancellation |
| `test_freeze` | Verify vault is frozen on dispute |
| `test_unauthorized_release` | Ensure non-admin cannot release funds |
| `test_double_lock` | Ensure same issue cannot be funded twice |

## Related Files

- [`contracts/src/lib.rs`](../contracts/src/lib.rs)
- [contract-overview.md](./contract-overview.md)
- [contract-deployment.md](./contract-deployment.md)
- [STELLAR_SDK_REGRESSION_SUITE.md](./STELLAR_SDK_REGRESSION_SUITE.md)

## TODO

- [ ] Add test coverage report generation
- [ ] Document test environment setup (simulated Soroban env)
- [ ] Add fuzzing tests for edge cases
