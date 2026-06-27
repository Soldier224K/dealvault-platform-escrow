# Wallet Connection

## Overview

DealVault integrates with Stellar-compatible wallets to allow maintainers to fund issues and contributors to receive payments. This document covers supported wallets and the connection flow.

## Supported Wallets

| Wallet | Type | Notes |
|---|---|---|
| **Freighter** | Browser extension | Primary supported wallet |
| WalletConnect | Mobile/Web | Planned |

## Connection Flow (Freighter)

1. User navigates to their profile or a funding page
2. Clicks "Connect Wallet"
3. Frontend calls `freighter.getPublicKey()`
4. User approves the connection in the Freighter popup
5. Frontend sends the public key to the backend via:

```
POST /api/v1/users/me/wallet
Body: { stellarPublicKey: "G..." }
```

6. Backend verifies the key format (valid Stellar address)
7. Key is stored on the user record

## Wallet Verification

To prevent key forgery, the backend may optionally require a signed challenge:
1. Backend generates a unique challenge string
2. Frontend asks Freighter to sign it
3. Backend verifies the signature against the claimed public key

## Network Mismatch

The frontend checks that Freighter is connected to the correct Stellar network (testnet/mainnet) and displays a warning if there's a mismatch.

## Related Files

- [`frontend/src/context/AuthContext.tsx`](../frontend/src/context/AuthContext.tsx)
- [`backend/src/routes/users.ts`](../backend/src/routes/users.ts)
- [usdc-payments.md](./usdc-payments.md)
- [stellar-wallet-integration.md](./stellar-wallet-integration.md)

## TODO

- [ ] Document Freighter SDK version compatibility
- [ ] Document WalletConnect integration plan
- [ ] Add disconnection and wallet-change flow
