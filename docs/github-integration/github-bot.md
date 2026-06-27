# GitHub Bot

## Overview

DealVault includes a GitHub App (bot) that automates repository interactions such as applying labels, commenting on issues, and syncing state changes between GitHub and the DealVault platform.

## GitHub App Setup

1. Create a GitHub App in your organization settings
2. Configure the required permissions (issues, labels, webhooks)
3. Generate and download the private key (`.pem`)
4. Install the app on your repositories

## Required Permissions

| Permission | Access Level |
|---|---|
| Issues | Read & Write |
| Labels | Read & Write |
| Pull Requests | Read |
| Metadata | Read |
| Webhooks | (configured at app level) |

## Bot Actions

| Trigger | Bot Action |
|---|---|
| Issue funded | Adds `dv:funded` label and posts bounty comment |
| Contributor assigned | Adds `dv:assigned` label |
| Work submitted | Posts "Work submitted for review" comment |
| Work approved | Adds `dv:completed` label; closes issue |
| Issue cancelled | Adds `dv:cancelled` label |

## Environment Variables

```
GITHUB_APP_ID=123456
GITHUB_APP_PRIVATE_KEY_PATH=./dealvaultbot.private-key.pem
GITHUB_WEBHOOK_SECRET=your_secret
```

## Related Files

- [`dealvaultbot.2026-06-06.private-key.pem`](../dealvaultbot.2026-06-06.private-key.pem)
- [`backend/src/services/githubBotService.ts`](../backend/src/services/githubBotService.ts)
- [github-issue-sync.md](./github-issue-sync.md)
- [github-label-workflow.md](./github-label-workflow.md)
- [github-webhook.md](./github-webhook.md)

## TODO

- [ ] Document GitHub App installation flow for maintainers
- [ ] Add bot comment templates
- [ ] Document bot error handling when API rate limited
