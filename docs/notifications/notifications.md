# Notifications

## Overview

DealVault uses a multi-channel notification system to keep maintainers and contributors informed of important events. Notifications are delivered via in-app alerts and email.

## Notification Channels

| Channel | Description |
|---|---|
| In-App | Real-time notifications in the dashboard (WebSocket) |
| Email | Transactional emails via SendGrid |

## Notification Triggers

| Event | Recipients | Channels |
|---|---|---|
| New application received | Maintainer | In-App + Email |
| Application selected | Contributor | In-App + Email |
| Application rejected | Contributor | In-App |
| Work submitted | Maintainer | In-App + Email |
| Work approved | Contributor | In-App + Email |
| Changes requested | Contributor | In-App + Email |
| Dispute opened | Maintainer | In-App + Email |
| Dispute resolved | Both parties | In-App + Email |
| KYC approved/rejected | User | Email |
| Repo approved/rejected | Maintainer | Email |

## User Preferences

Users can configure which notifications they receive via their profile settings.

## Related Files

- [email-notifications.md](./email-notifications.md)
- [realtime-notifications.md](./realtime-notifications.md)
- [notifications-api.md](./notifications-api.md)

## TODO

- [ ] Document notification preferences storage and API
- [ ] Add push notification support (PWA)
- [ ] Document notification rate limiting (deduplication)
