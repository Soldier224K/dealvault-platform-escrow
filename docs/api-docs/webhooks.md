# Webhooks

## Overview

DealVault can send outbound webhook notifications to configured endpoints when key events occur on the platform. This allows third-party systems to react to DealVault events in real time.

## Registering a Webhook

```
POST /api/v1/webhooks
Body: {
  url: "https://your-server.com/hooks/dealvault",
  events: ["issue.funded", "work.approved", "payout.released"],
  secret: "your_webhook_secret"
}
```

## Event Types

| Event | Trigger |
|---|---|
| `issue.funded` | An issue is funded with USDC |
| `issue.assigned` | A contributor is assigned to an issue |
| `work.submitted` | A contributor submits their work |
| `work.approved` | A maintainer approves the submitted work |
| `payout.released` | USDC is released to the contributor |
| `dispute.opened` | A dispute is filed |
| `dispute.resolved` | Admin resolves the dispute |

## Webhook Payload

```json
{
  "event": "payout.released",
  "timestamp": "2026-06-01T12:00:00Z",
  "data": {
    "issueId": "issue_abc123",
    "amount": 500,
    "contributorAddress": "G...",
    "txHash": "abc..."
  }
}
```

## Signature Verification

DealVault signs each webhook payload with your secret:
```
X-DealVault-Signature: sha256=<hmac_hex>
```

## Related Files

- [notifications.md](./notifications.md)
- [API_PATTERNS.md](./API_PATTERNS.md)

## TODO

- [ ] Document retry policy for failed webhook deliveries
- [ ] Add webhook delivery log API
- [ ] Document webhook endpoint registration UI
