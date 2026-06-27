# Real-Time Notifications

## Overview

DealVault delivers real-time in-app notifications using WebSockets. When an event occurs, connected clients receive an instant push notification without needing to poll.

## Technology

- **Protocol**: WebSocket (Socket.io or native WS)
- **Backend**: Node.js WebSocket server integrated with the Express app
- **Frontend**: WebSocket client in React context

## Connection

The frontend establishes a WebSocket connection on login:
```
wss://api.dealvault.io/ws?token=<access_token>
```

The token is validated server-side on connection.

## Events

The server emits the following events to the client:

| Event Name | Payload |
|---|---|
| `notification` | New notification object |
| `notification:read` | Notification marked as read |
| `ping` | Keepalive |

## Example Payload

```json
{
  "event": "notification",
  "data": {
    "id": "notif_abc",
    "type": "WORK_APPROVED",
    "title": "Work Approved!",
    "message": "Your bounty of $475 USDC has been sent.",
    "createdAt": "2026-06-01T12:00:00Z"
  }
}
```

## Reconnection

The frontend client automatically reconnects on disconnection using exponential backoff.

## Related Files

- [`backend/src/websocket/`](../backend/src/websocket/)
- [notifications.md](./notifications.md)
- [notifications-api.md](./notifications-api.md)

## TODO

- [ ] Document WebSocket authentication token refresh
- [ ] Add connection limit per user
- [ ] Document scaling WebSocket connections (sticky sessions / Redis adapter)
