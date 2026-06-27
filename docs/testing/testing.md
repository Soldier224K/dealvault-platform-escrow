# Testing

## Overview

This document provides an overview of the testing strategy for the DealVault platform, covering unit tests, integration tests, and contract tests.

## Test Stack

| Tool | Purpose |
|---|---|
| **Jest** | Unit and integration test runner (backend) |
| **Supertest** | HTTP integration tests |
| **Vitest** | Frontend unit tests |
| **React Testing Library** | Frontend component tests |
| **Cargo test** | Soroban contract tests |

## Test Types

### Unit Tests

Test individual functions and services in isolation with mocked dependencies.

```bash
cd backend && npm run test:unit
cd frontend && npm run test
```

### Integration Tests

Test API endpoints against a real test database.

```bash
cd backend && npm run test:integration
```

### Contract Tests

Test the Soroban smart contract using the Soroban SDK test environment.

```bash
cd contracts && cargo test
```

## Code Coverage

```bash
cd backend && npm run test:coverage
```

Coverage reports are output to `backend/coverage/`.

## CI

All tests run automatically on every PR via GitHub Actions.

## Related Files

- [`.github/workflows/test.yml`](../.github/workflows/test.yml)
- [testing-db.md](./testing-db.md)
- [contract-testing.md](./contract-testing.md)
- [performance-testing.md](./performance-testing.md)

## TODO

- [ ] Set up coverage thresholds and enforce in CI
- [ ] Add E2E tests with Playwright
- [ ] Document test data seeding strategy
