# Cron Jobs

## Overview

DealVault runs scheduled background tasks (cron jobs) to handle periodic maintenance, data synchronization, and cleanup operations.

## Cron Job Schedule

| Job | Schedule | Description |
|---|---|---|
| `github-issue-poll` | Every 15 min | Poll GitHub for missed webhook events |
| `expire-campaigns` | Daily at midnight | Mark campaigns past `expiresAt` as expired |
| `rollover-cancelled-issues` | Every hour | Process refunds for cancelled issues |
| `reputation-recalculate` | Weekly Sunday 2am | Full reputation recalculation pass |
| `cleanup-stale-applications` | Daily at 3am | Remove applications older than 90 days |
| `kyc-reminder` | Daily at 9am | Send KYC reminder emails to pending users |

## Implementation

Cron jobs are implemented using `node-cron` or Bull's repeatable job feature.

```typescript
import cron from 'node-cron';

cron.schedule('*/15 * * * *', async () => {
  await githubIssuePollJob();
});
```

## Monitoring

Cron job executions are logged to the audit log and can be monitored via the admin panel.

## Related Files

- [`backend/src/cron/`](../backend/src/cron/)
- [jobs.md](./jobs.md)
- [github-issue-sync.md](./github-issue-sync.md)
- [issue-rollover.md](./issue-rollover.md)

## TODO

- [ ] Add alerting for cron job failures
- [ ] Document cron job timezone configuration
- [ ] Add distributed lock to prevent duplicate runs in multi-instance deployments
