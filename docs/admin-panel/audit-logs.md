# Audit Logs Reference

## Overview

This document is a reference for all audit log action codes used in DealVault, grouped by category.

## Action Codes

### Authentication

| Code | Description |
|---|---|
| `AUTH_LOGIN` | User logged in via GitHub OAuth |
| `AUTH_LOGOUT` | User logged out |
| `AUTH_TOKEN_REFRESH` | Access token refreshed |

### User Management

| Code | Description |
|---|---|
| `USER_CREATED` | New user account created |
| `USER_ROLE_CHANGED` | User role updated |
| `USER_KYC_APPROVED` | KYC approved (by Sumsub or admin) |
| `USER_KYC_REJECTED` | KYC rejected |
| `USER_WALLET_LINKED` | Stellar wallet linked to account |
| `USER_SUSPENDED` | User account suspended by admin |

### Repository

| Code | Description |
|---|---|
| `REPO_SUBMITTED` | Maintainer submitted a repository |
| `REPO_APPROVED` | Admin approved repository |
| `REPO_REJECTED` | Admin rejected repository |

### Issues

| Code | Description |
|---|---|
| `ISSUE_FUNDED` | Issue funded with USDC |
| `ISSUE_ASSIGNED` | Contributor assigned to issue |
| `ISSUE_WORK_SUBMITTED` | Contributor submitted work |
| `ISSUE_APPROVED` | Work approved by maintainer |
| `ISSUE_CANCELLED` | Issue cancelled |
| `ISSUE_DISPUTED` | Dispute raised on issue |

### Payments

| Code | Description |
|---|---|
| `PAYOUT_RELEASED` | USDC released to contributor |
| `PAYOUT_REFUNDED` | USDC refunded to maintainer |
| `FEE_COLLECTED` | Platform fee collected |

### Disputes

| Code | Description |
|---|---|
| `DISPUTE_OPENED` | Dispute case created |
| `DISPUTE_RESOLVED` | Admin resolved the dispute |
| `EVIDENCE_SUBMITTED` | Evidence uploaded |

## Related Files

- [audit-logging.md](./audit-logging.md)
- [`backend/src/models/auditLog.ts`](../backend/src/models/auditLog.ts)

## TODO

- [ ] Add admin-specific action codes
- [ ] Add campaign action codes
- [ ] Document webhook audit events
