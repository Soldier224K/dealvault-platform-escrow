# Leaderboard

## Overview

The DealVault leaderboard showcases the top contributors ranked by reputation score. It provides visibility for high-performing contributors and motivates engagement.

## Leaderboard Types

| Type | Description |
|---|---|
| All-Time | Top contributors by total reputation score |
| Monthly | Top contributors this calendar month |
| By Language | Top contributors per tech stack |

## Leaderboard Entry

Each entry displays:
- Rank
- GitHub avatar and username
- Reputation level badge
- Total issues completed
- Total USDC earned (optional, user can hide)
- Reputation score

## API

```
GET /api/v1/leaderboard?type=monthly&page=1&limit=50
```

## Update Frequency

Leaderboard rankings are updated in real time after each completed bounty.

## Related Files

- [`backend/src/routes/leaderboard.ts`](../backend/src/routes/leaderboard.ts)
- [reputation-system.md](./reputation-system.md)
- [reviews.md](./reviews.md)

## TODO

- [ ] Document leaderboard filtering by technology/language
- [ ] Add opt-out for earnings display
- [ ] Document caching strategy for leaderboard queries
