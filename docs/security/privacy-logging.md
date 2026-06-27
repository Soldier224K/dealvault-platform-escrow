# Privacy & Logging

## Overview

DealVault takes user privacy seriously. This document covers how user data is handled in application logs and what data is redacted or masked to protect PII.

## PII in Logs

The following data is considered PII and must not appear in plain text in logs:

| Data | Treatment |
|---|---|
| Email addresses | Masked (`u***@example.com`) |
| Stellar public keys | Truncated (first 6 + last 4 chars) |
| JWT tokens | Never logged |
| KYC document data | Never logged |
| GitHub OAuth tokens | Never logged |
| Sumsub API responses | Partially redacted |

## Log Levels

| Level | Usage |
|---|---|
| `error` | Exceptions, failed operations |
| `warn` | Recoverable errors, unexpected behavior |
| `info` | Key business events (issue funded, payout sent) |
| `debug` | Development only; disabled in production |

## Log Storage

- Application logs are streamed to stdout and collected by the container orchestrator
- Logs are stored for **30 days** in production

## GDPR Compliance

On user account deletion:
- Personal data is deleted from the database
- Audit logs retain only anonymized references

## Related Files

- [`backend/src/utils/logger.ts`](../backend/src/utils/logger.ts)
- [security.md](./security.md)
- [audit-logging.md](./audit-logging.md)

## TODO

- [ ] Document log aggregation setup (Datadog, Logtail, etc.)
- [ ] Add PII masking unit tests
- [ ] Document right-to-erasure implementation
