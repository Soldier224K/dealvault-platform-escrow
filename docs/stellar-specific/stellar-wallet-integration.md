# Stellar Wallet Integration

## Overview

DealVault integrates with the **Freighter** browser extension to enable users to sign Stellar transactions directly in the browser. This document covers the frontend wallet integration.

## Freighter SDK

```bash
npm install @stellar/freighter-api
```

## Key API Calls

### Check if Freighter is Installed

```typescript
import { isConnected } from '@stellar/freighter-api';
const connected = await isConnected();
```

### Get Public Key

```typescript
import { getPublicKey } from '@stellar/freighter-api';
const publicKey = await getPublicKey(); // triggers Freighter popup
```

### Sign Transaction

```typescript
import { signTransaction } from '@stellar/freighter-api';
const signedXdr = await signTransaction(xdrTransaction, {
  network: 'TESTNET',
  networkPassphrase: 'Test SDF Network ; September 2015',
});
```

## Network Mismatch Detection

Before prompting any transaction, the frontend checks that Freighter is connected to the correct network and displays an error if not.

## Wallet Context

The wallet state (public key, connection status) is managed via a React context provider.

## Related Files

- [`frontend/src/context/AuthContext.tsx`](../frontend/src/context/AuthContext.tsx)
- [wallet-connection.md](./wallet-connection.md)
- [usdc-payments.md](./usdc-payments.md)

## TODO

- [ ] Document WalletConnect integration (planned)
- [ ] Add wallet disconnection flow
- [ ] Document error states (user rejected, network mismatch)
