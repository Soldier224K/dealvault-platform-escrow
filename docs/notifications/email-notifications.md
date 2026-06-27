# Email Notifications

## Overview

DealVault sends transactional emails using **SendGrid**. This document covers email event triggers, templates, and configuration.

## Email Provider

- **Provider**: SendGrid
- **From address**: `noreply@dealvault.io`
- **Environment variable**: `SENDGRID_API_KEY`

## Email Templates

| Template ID | Event | Subject |
|---|---|---|
| `application_received` | New application on issue | "New application on your bounty: {issue_title}" |
| `application_selected` | Contributor selected | "You've been selected! 🎉 Work on {issue_title}" |
| `work_submitted` | Work submitted for review | "Review requested: {contributor} submitted work" |
| `work_approved` | Work approved + payment sent | "Payment sent! 💸 Your bounty for {issue_title}" |
| `work_changes_requested` | Changes requested | "Changes requested on {issue_title}" |
| `repo_approved` | Repo submission approved | "Your repository is live on DealVault!" |
| `dispute_resolved` | Dispute outcome | "Dispute resolved: {decision}" |
| `kyc_approved` | KYC passed | "KYC Verified — you can now receive payments" |

## Email Queue

Emails are queued via Bull and sent asynchronously to avoid blocking API requests.

## Related Files

- [`backend/src/services/emailService.ts`](../backend/src/services/emailService.ts)
- [notifications.md](./notifications.md)
- [jobs.md](./jobs.md)

## TODO

- [ ] Add email template HTML/content for each type
- [ ] Document unsubscribe handling
- [ ] Add email open/click tracking setup
