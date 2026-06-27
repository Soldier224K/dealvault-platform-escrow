# Operations Metrics

## Overview

This document covers the key metrics monitored for the DealVault platform and how they are collected.

## Key Metrics

### API Performance

| Metric | Target |
|---|---|
| P99 response time | < 500ms |
| Error rate (5xx) | < 0.1% |
| Request throughput | > 200 req/s |

### Business Metrics

| Metric | Description |
|---|---|
| Active campaigns | Number of live campaigns |
| Funded issues | Total open funded issues |
| Monthly USDC volume | Total USDC transacted per month |
| KYC approval rate | % of KYC applications approved |
| Dispute rate | % of completed issues that had disputes |

### Infrastructure Metrics

| Metric | Tool |
|---|---|
| CPU / Memory | Docker stats / cloud provider |
| DB connections | PostgreSQL `pg_stat_activity` |
| Redis memory | `INFO memory` |
| Stellar transaction success rate | Horizon API monitoring |

## Monitoring Setup

Metrics are collected via:
- **Application**: Custom middleware emitting metrics
- **Infrastructure**: Cloud provider native monitoring
- **Alerting**: PagerDuty / Slack alerts on threshold breaches

## Dashboards

Dashboards are configured in Datadog / Grafana (TBD per deployment).

## Related Files

- [operations.md](./operations.md)
- [performance-testing.md](./performance-testing.md)
- [deployment.md](./deployment.md)

## TODO

- [ ] Document Datadog dashboard setup
- [ ] Add alert threshold configuration
- [ ] Document weekly metrics review process
