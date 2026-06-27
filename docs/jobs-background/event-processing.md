# Event Processing

## Overview

This document covers how DealVault processes both internal domain events and external events (GitHub webhooks, Sumsub webhooks, Stellar Horizon events) in the background.

## Event Sources

| Source | Events | Processing Method |
|---|---|---|
| GitHub Webhooks | Issue changes, App install | Bull job queue |
| Sumsub Webhooks | KYC status changes | Bull job queue |
| Stellar Horizon | Payment, transaction events | SSE stream + queue |
| Internal Domain | Issue funded, payout released | In-process event emitter |

## Event Processing Flow

```
Incoming Webhook/Event
  → Validated (HMAC signature)
    → HTTP 200 returned immediately
      → Job added to Bull queue
        → Worker processes job asynchronously
          → DB updated, notifications sent
```

## Internal Events

DealVault uses an internal event bus (Node.js `EventEmitter` or similar) to decouple business logic:

```typescript
eventBus.emit('issue.funded', { issueId, amount, maintainerId });
// Subscribers: notification service, audit service, github bot service
```

## Dead Letter Handling

Jobs that fail all retries are moved to a dead letter queue. Admins can replay or investigate from the Bull Board dashboard.

## Related Files

- [`backend/src/jobs/`](../backend/src/jobs/)
- [`backend/src/events/`](../backend/src/events/)
- [jobs.md](./jobs.md)
- [cron-jobs.md](./cron-jobs.md)
- [github-webhook.md](./github-webhook.md)
- [stellar-horizon-events.md](./stellar-horizon-events.md)

## TODO

- [ ] Document event schema for each domain event type
- [ ] Add event replay capability for missed events
- [ ] Document scaling event workers horizontally
