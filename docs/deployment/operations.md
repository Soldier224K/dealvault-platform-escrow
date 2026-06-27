# Operations Runbook

## Overview

This runbook covers day-to-day operational procedures for the DealVault platform, including health checks, incident response, and common operational tasks.

## Health Check

```
GET /api/v1/health
```

Expected response:
```json
{
  "status": "ok",
  "db": "ok",
  "redis": "ok",
  "stellar": "ok"
}
```

## Common Operational Tasks

### Restart the API Service

```bash
docker restart dealvault-api
```

### View Live Logs

```bash
docker logs -f dealvault-api
```

### Run a Database Migration

```bash
DATABASE_URL=<prod_url> npx prisma migrate deploy
```

### Force-Resolve a Stuck Issue

If an issue is stuck in an invalid state (e.g., `in_review` with an expired contract), an admin can manually update the state via the admin API.

### Clear a Redis Queue

```bash
redis-cli -u $REDIS_URL FLUSHDB
```
⚠️ This clears all pending jobs. Only do this if jobs are confirmed stuck.

## Incident Response

1. **Alert received** → Check `/api/v1/health`
2. **DB down** → Check managed DB status page; restore from last backup if needed
3. **Stellar API degraded** → Monitor [Stellar Status Page](https://status.stellar.org)
4. **High error rate** → Check logs for root cause; roll back if recent deploy

## On-Call Contacts

| Role | Contact |
|---|---|
| Platform Lead | TODO |
| DB Admin | TODO |

## Related Files

- [deployment.md](./deployment.md)
- [operations-metrics.md](./operations-metrics.md)
- [error-handling.md](./error-handling.md)

## TODO

- [ ] Add on-call contact information
- [ ] Document backup restoration procedure
- [ ] Add SLA targets per service
