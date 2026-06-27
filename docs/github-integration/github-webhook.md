# GitHub Webhook

## Overview

DealVault receives webhook events from GitHub to keep issue data synchronized and trigger bot actions. This document covers the webhook configuration, event handling, and security.

## Webhook URL

```
POST https://api.dealvault.io/api/v1/webhooks/github
```

For local development:
```
POST http://localhost:3001/api/v1/webhooks/github
```

Use a tool like [smee.io](https://smee.io) or `ngrok` to proxy webhooks to localhost.

## Webhook Secret

All incoming webhooks are validated using the `GITHUB_WEBHOOK_SECRET`. The signature is in the `X-Hub-Signature-256` header.

```typescript
const sig = crypto
  .createHmac('sha256', GITHUB_WEBHOOK_SECRET)
  .update(rawBody)
  .digest('hex');
// Compare with X-Hub-Signature-256: sha256=<sig>
```

## Handled Events

| Event | Action |
|---|---|
| `issues` | Sync issue metadata |
| `issue_comment` | No action currently |
| `push` | No action currently |
| `pull_request` | No action currently |
| `installation` | Handle GitHub App install/uninstall |

## Event Processing

Webhook events are processed asynchronously via a Bull job queue to avoid blocking the HTTP response.

## Related Files

- [`backend/src/routes/webhooks.ts`](../backend/src/routes/webhooks.ts)
- [`backend/src/services/githubWebhookService.ts`](../backend/src/services/githubWebhookService.ts)
- [github-issue-sync.md](./github-issue-sync.md)
- [github-bot.md](./github-bot.md)

## TODO

- [ ] Document pull request event handling for auto-submission
- [ ] Add webhook delivery monitoring
- [ ] Document handling of duplicate webhook deliveries
