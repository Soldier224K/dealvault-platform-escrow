# Stellar SDK Integration

## Overview

The DealVault backend uses the **Stellar SDK for JavaScript** to interact with the Stellar network, build transactions, submit them to Horizon, and invoke Soroban smart contract functions.

## SDK Version

```json
"@stellar/stellar-sdk": "^11.x"
```

## Key Modules Used

| Module | Purpose |
|---|---|
| `Horizon.Server` | Querying account data, submitting transactions |
| `TransactionBuilder` | Building Stellar transactions |
| `Operation` | Adding operations to transactions |
| `Asset` | Defining USDC asset |
| `Contract` | Invoking Soroban contract functions |
| `SorobanRpc.Server` | Simulating and submitting contract calls |

## Common Operations

### Checking Account Balance

```typescript
const server = new Horizon.Server(HORIZON_URL);
const account = await server.loadAccount(publicKey);
const usdcBalance = account.balances.find(b => b.asset_code === 'USDC');
```

### Simulating a Contract Call

```typescript
const server = new SorobanRpc.Server(SOROBAN_RPC_URL);
const result = await server.simulateTransaction(transaction);
```

### Submitting a Signed Transaction

```typescript
const result = await server.submitTransaction(signedXdr);
```

## Related Files

- [`backend/src/services/stellarService.ts`](../backend/src/services/stellarService.ts)
- [stellar-network.md](./stellar-network.md)
- [soroban-contract.md](./soroban-contract.md)
- [STELLAR_SDK_REGRESSION_SUITE.md](./STELLAR_SDK_REGRESSION_SUITE.md)

## TODO

- [ ] Document SDK version pinning and upgrade procedure
- [ ] Add error handling patterns for Horizon submission failures
- [ ] Document fee bump transaction usage
