# Vault State Machine

## Overview

The DealVault Soroban vault contract uses a state machine to control the lifecycle of each issue's escrow vault. This document describes all states and valid transitions.

## States

| State | Description |
|---|---|
| `OPEN` | Issue exists but not yet funded |
| `FUNDED` | USDC locked in escrow; accepting applications |
| `ASSIGNED` | Contributor selected; work in progress |
| `IN_REVIEW` | Contributor submitted work |
| `COMPLETED` | Work approved; funds released to contributor |
| `REFUNDED` | Issue cancelled; funds returned to maintainer |
| `DISPUTED` | Dispute raised; funds frozen |
| `RESOLVED` | Dispute resolved; funds released per resolution |

## State Transitions

```
OPEN
  └─[lock_funds]──────────→ FUNDED
                              └─[assign contributor]──→ ASSIGNED
                                                          └─[submit work]──→ IN_REVIEW
                                                                               ├─[approve]──→ COMPLETED
                                                                               ├─[reject/changes]──→ ASSIGNED
                                                                               └─[dispute]──→ DISPUTED
                              └─[cancel]──→ REFUNDED          └─[resolve]──→ RESOLVED
```

## Valid Transitions Table

| From | To | Trigger | Actor |
|---|---|---|---|
| `OPEN` | `FUNDED` | `lock_funds` | Maintainer |
| `FUNDED` | `ASSIGNED` | Applicant selected | Backend |
| `FUNDED` | `REFUNDED` | Issue cancelled | Maintainer/Admin |
| `ASSIGNED` | `IN_REVIEW` | Work submitted | Contributor |
| `IN_REVIEW` | `COMPLETED` | Work approved | Maintainer |
| `IN_REVIEW` | `ASSIGNED` | Changes requested | Maintainer |
| `IN_REVIEW` | `DISPUTED` | Dispute raised | Contributor |
| `DISPUTED` | `RESOLVED` | Admin resolves | Admin |

## Related Files

- [soroban-contract.md](./soroban-contract.md)
- [contract-functions.md](./contract-functions.md)
- [VAULT_API.md](./VAULT_API.md)
- [disputes.md](./disputes.md)

## TODO

- [ ] Add timeout-based auto-transitions (e.g., auto-refund after 90 days)
- [ ] Document on-chain event emitted at each transition
- [ ] Add state machine diagram as an image
