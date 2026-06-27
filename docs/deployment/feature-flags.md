# Feature Flags

## Overview

DealVault uses a feature flag system to enable gradual rollouts, A/B tests, and to quickly disable features in production without redeploying.

## Implementation

Feature flags are stored as environment variables and/or in the database, read at runtime by the backend.

## Current Feature Flags

| Flag | Default | Description |
|---|---|---|
| `ENABLE_KYC` | `true` | Enforce KYC before payouts |
| `ENABLE_DISPUTES` | `true` | Allow contributors to file disputes |
| `ENABLE_LEADERBOARD` | `true` | Show public leaderboard |
| `ENABLE_COMMUNITY_FUNDING` | `false` | Third-party issue sponsorship |
| `ENABLE_WALLETCONNECT` | `false` | WalletConnect wallet support |
| `ENABLE_EMAIL_NOTIFICATIONS` | `true` | Outbound email sending |
| `MAINTENANCE_MODE` | `false` | Return 503 for all non-admin requests |

## Checking Flags in Code

```typescript
import { featureFlags } from '../config/featureFlags';

if (featureFlags.ENABLE_DISPUTES) {
  // dispute logic
}
```

## Maintenance Mode

When `MAINTENANCE_MODE=true`, all non-admin API requests return:

```json
HTTP 503 Service Unavailable
{ "error": "Platform is under maintenance. Please try again later." }
```

## Related Files

- [`backend/src/config/featureFlags.ts`](../backend/src/config/featureFlags.ts)
- [environment-variables.md](./environment-variables.md)
- [deployment.md](./deployment.md)

## TODO

- [ ] Migrate to a proper feature flag service (LaunchDarkly, Flagsmith)
- [ ] Add per-user feature flag overrides for beta testing
- [ ] Document how to enable/disable flags without a redeploy
