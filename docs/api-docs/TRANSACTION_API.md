# Transaction API

## Overview

This document covers the Transaction API, which allows users to query the history of Stellar blockchain transactions associated with their DealVault activity.

## Transaction Types

| Type | Description |
|---|---|
| `LOCK` | USDC locked into escrow vault |
| `RELEASE` | USDC released to contributor |
| `REFUND` | USDC returned to maintainer |
| `FEE` | Platform fee collected |

## Endpoints

### List My Transactions

```
GET /api/v1/transactions
Query: type, from, to, page, limit
```

**Response**:
```json
{
  "success": true,
  "data": [
    {
      "id": "txn_abc",
      "type": "RELEASE",
      "amount": 475,
      "currency": "USDC",
      "stellarTxHash": "abc123...",
      "issueId": "issue_xyz",
      "createdAt": "2026-06-01T12:00:00Z"
    }
  ]
}
```

### Get Transaction Detail

```
GET /api/v1/transactions/:id
```

### Get Issue Transactions

```
GET /api/v1/issues/:id/transactions
```

## Stellar Transaction Link

Each transaction includes a `stellarTxHash` that can be viewed on Stellar Expert:
```
https://stellar.expert/explorer/testnet/tx/<txHash>
```

## Related Files

- [`backend/src/routes/transactions.ts`](../backend/src/routes/transactions.ts)
- [escrow-system.md](./escrow-system.md)
- [usdc-payments.md](./usdc-payments.md)
- [stellar-network.md](./stellar-network.md)

## TODO

- [ ] Document admin transaction query endpoints
- [ ] Add CSV export for transaction history
- [ ] Document transaction reconciliation process
