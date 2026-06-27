# Notifications API

## Overview

This document covers the DealVault Notifications API, which allows clients to retrieve a user's notification history and mark notifications as read.

## Notification Types

| Type | Description |
|---|---|
| `APPLICATION_RECEIVED` | Maintainer: new application on your issue |
| `APPLICATION_SELECTED` | Contributor: you've been selected |
| `APPLICATION_REJECTED` | Contributor: not selected for the issue |
| `WORK_SUBMITTED` | Maintainer: contributor submitted work |
| `WORK_APPROVED` | Contributor: work approved, payout sent |
| `WORK_CHANGES_REQUESTED` | Contributor: changes requested |
| `DISPUTE_OPENED` | Dispute filed on your issue |
| `DISPUTE_RESOLVED` | Dispute resolution outcome |
| `KYC_APPROVED` | KYC verified |
| `KYC_REJECTED` | KYC failed |
| `REPO_APPROVED` | Repository submission approved |

## Endpoints

### List Notifications

```
GET /api/v1/notifications
Query: unread=true, page=1, limit=20
```

### Mark as Read

```
PATCH /api/v1/notifications/:id/read
```

### Mark All as Read

```
PATCH /api/v1/notifications/read-all
```

## Notification Object

```json
{
  "id": "notif_abc",
  "type": "WORK_APPROVED",
  "title": "Work Approved!",
  "message": "Your work on issue #42 has been approved. Payment sent.",
  "read": false,
  "createdAt": "2026-06-01T12:00:00Z",
  "metadata": { "issueId": "issue_abc", "amount": 200 }
}
```

## Related Files

- [notifications.md](./notifications.md)
- [realtime-notifications.md](./realtime-notifications.md)
- [email-notifications.md](./email-notifications.md)

## TODO

- [ ] Document WebSocket event format for real-time delivery
- [ ] Add notification preferences API
- [ ] Document push notification support (if planned)
