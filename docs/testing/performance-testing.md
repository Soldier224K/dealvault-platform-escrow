# Performance Testing

## Overview

This document covers performance testing strategies and tools used to ensure the DealVault API meets latency and throughput requirements under load.

## Performance Goals

| Endpoint | Target P99 Latency | Target Throughput |
|---|---|---|
| `GET /api/v1/issues` | < 200ms | 500 req/s |
| `POST /api/v1/applications` | < 300ms | 200 req/s |
| `GET /api/v1/leaderboard` | < 150ms | 1000 req/s |
| `POST /api/v1/auth/github/callback` | < 500ms | 100 req/s |

## Tools

| Tool | Usage |
|---|---|
| **k6** | Load and stress testing |
| **Autocannon** | Quick local benchmarking |
| **Datadog APM** | Production performance monitoring |

## Running Load Tests

```bash
# Install k6
brew install k6

# Run the issue explorer load test
k6 run tests/performance/issues.k6.js
```

## Test Scenarios

| Scenario | Description |
|---|---|
| Baseline | 10 VUs, 30 seconds |
| Load | 100 VUs, 5 minutes |
| Stress | Ramp to 500 VUs, find break point |
| Spike | Sudden burst of 1000 VUs for 30 seconds |

## Related Files

- [`backend/tests/performance/`](../backend/tests/performance/)
- [operations-metrics.md](./operations-metrics.md)
- [testing.md](./testing.md)

## TODO

- [ ] Document database query performance benchmarks
- [ ] Add leaderboard query caching benchmarks
- [ ] Set up continuous performance benchmarking in CI
