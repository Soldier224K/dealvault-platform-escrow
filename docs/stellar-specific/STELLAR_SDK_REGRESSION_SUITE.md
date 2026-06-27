# Stellar SDK Regression Suite

## Overview

This document covers the regression test suite for Stellar SDK integration in DealVault. These tests verify that the backend's Stellar/Soroban interactions remain correct across SDK upgrades and network changes.

## Test Goals

- Ensure USDC balance checks work correctly
- Ensure transaction building is correct for each operation type
- Ensure contract invocations simulate and submit correctly
- Catch breaking changes after Stellar SDK upgrades

## Test Structure

```
backend/tests/stellar/
├── balance.test.ts          # Account balance queries
├── transaction.test.ts      # Transaction building
├── contract-invoke.test.ts  # Soroban contract calls
└── horizon-events.test.ts   # Horizon event streaming
```

## Running the Suite

```bash
cd backend
npm run test:stellar
```

Tests run against the **Stellar Testnet** unless a mock is configured.

## Mock Strategy

Horizon and Soroban RPC calls are mocked in unit tests using `jest.mock()`. Integration tests use the real testnet.

## Upgrade Procedure

When upgrading `@stellar/stellar-sdk`:
1. Run the full regression suite
2. Review changelog for breaking changes
3. Update any affected service files
4. Re-run and confirm all tests pass

## Related Files

- [`backend/tests/stellar/`](../backend/tests/stellar/)
- [STELLAR_SDK_INTEGRATION.md](./STELLAR_SDK_INTEGRATION.md)
- [stellar-network.md](./stellar-network.md)

## TODO

- [ ] Add regression tests for fee bump transactions
- [ ] Add tests for trustline verification
- [ ] Document testnet account funding for CI
