# Stellar Horizon Events

## Overview

DealVault monitors the Stellar network for transaction events using Horizon's event streaming API. This allows the backend to react to on-chain events such as USDC transfers.

## Event Streaming

Horizon supports Server-Sent Events (SSE) for streaming real-time transaction and payment data.

## Monitored Events

| Event Type | Trigger | DealVault Action |
|---|---|---|
| Payment received | USDC arrives at vault contract | Confirm escrow funding |
| Transaction confirmed | Contract call executed | Update issue state |

## Implementation

```typescript
const server = new Horizon.Server(HORIZON_URL);

server.payments()
  .forAccount(CONTRACT_ADDRESS)
  .stream({
    onmessage: (payment) => {
      // Handle incoming USDC payment
    },
    onerror: (err) => {
      logger.error('Horizon stream error', err);
    },
  });
```

## Cursor Management

The backend tracks the last processed cursor to resume streaming after restarts without replaying old events.

## Related Files

- [`backend/src/services/horizonEventService.ts`](../backend/src/services/horizonEventService.ts)
- [stellar-network.md](./stellar-network.md)
- [STELLAR_SDK_INTEGRATION.md](./STELLAR_SDK_INTEGRATION.md)

## TODO

- [ ] Document cursor persistence strategy
- [ ] Add event deduplication logic
- [ ] Document reconnection logic for dropped SSE connections
