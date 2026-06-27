# Jobs

## Overview

DealVault uses a background job queue (Bull + Redis) to process asynchronous tasks outside of the HTTP request lifecycle. This document covers the job system architecture and available job types.

## Job Queue Stack

- **Queue**: Bull
- **Backing Store**: Redis
- **Worker**: Separate Node.js worker process (or same process in development)

## Job Types

| Job | Queue | Trigger | Description |
|---|---|---|---|
| `send-email` | `emails` | Various events | Sends transactional email via SendGrid |
| `github-sync` | `github` | Webhook receipt | Syncs GitHub issue data to DB |
| `kyc-check` | `kyc` | Sumsub webhook | Processes KYC status update |
| `payout` | `payouts` | Work approval | Executes Stellar USDC transfer |
| `reputation-update` | `reputation` | Issue completion | Recalculates contributor reputation |
| `notification` | `notifications` | Various events | Creates in-app notification record |

## Job Retry Policy

All jobs retry up to **3 times** with exponential backoff on failure.

## Monitoring

Bull Board (or similar) dashboard is available at `/admin/queues` for admins to monitor job status.

## Related Files

- [`backend/src/jobs/`](../backend/src/jobs/)
- [cron-jobs.md](./cron-jobs.md)
- [event-processing.md](./event-processing.md)
- [email-notifications.md](./email-notifications.md)

## TODO

- [ ] Document job failure alerting (dead letter queue)
- [ ] Add Bull Board setup instructions
- [ ] Document job priority configuration
