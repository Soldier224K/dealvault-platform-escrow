# GitHub Issue Sync

## Overview

DealVault keeps its internal issue records synchronized with GitHub issues in real time. This document covers how sync works, what triggers it, and how conflicts are handled.

## Sync Mechanisms

### 1. GitHub Webhooks (Primary)

GitHub sends webhook events to the DealVault backend whenever issues change. This is the primary sync mechanism.

**Relevant events**:
- `issues.opened`
- `issues.closed`
- `issues.edited`
- `issues.deleted`
- `issues.labeled`
- `issues.assigned`

### 2. Polling (Fallback)

A cron job periodically polls GitHub's REST API for issues in each registered repository. This serves as a fallback when webhooks are missed.

## Sync Rules

| GitHub Event | DealVault Action |
|---|---|
| Issue opened | Create or update issue record |
| Issue closed | Mark as `closed` (doesn't affect escrow) |
| Issue deleted | Soft-delete the record |
| Issue edited (title/body) | Update the DealVault record |

## Conflict Resolution

If a discrepancy is detected between GitHub and DealVault:
- GitHub is treated as the **source of truth** for issue metadata
- DealVault is the source of truth for bounty state (funded, assigned, etc.)

## Related Files

- [`backend/src/services/githubSyncService.ts`](../backend/src/services/githubSyncService.ts)
- [github-webhook.md](./github-webhook.md)
- [github-bot.md](./github-bot.md)
- [cron-jobs.md](./cron-jobs.md)

## TODO

- [ ] Document handling of issues moved between repos
- [ ] Add webhook delivery monitoring/alerting
- [ ] Document sync lag tolerance
