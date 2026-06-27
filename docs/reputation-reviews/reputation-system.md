# Reputation System

## Overview

DealVault maintains a reputation score for each contributor based on their activity on the platform. Reputation affects their visibility on the leaderboard and can influence maintainer selection decisions.

## Reputation Score Factors

| Factor | Points |
|---|---|
| Completed bounty (easy) | +10 |
| Completed bounty (medium) | +25 |
| Completed bounty (hard) | +50 |
| 5-star review received | +15 |
| Work rejected | -5 |
| Dispute lost | -20 |
| KYC verified | +5 (one-time) |

## Score Display

The reputation score is displayed:
- On the user's public profile
- On their application cards (visible to maintainers)
- On the leaderboard

## Score Calculation

Scores are recalculated after each completed or disputed issue. The calculation is handled by the `reputationService`.

## Reputation Levels (Badges)

| Score Range | Level |
|---|---|
| 0–49 | Newcomer |
| 50–149 | Contributor |
| 150–499 | Trusted |
| 500–999 | Expert |
| 1000+ | Elite |

## Related Files

- [`backend/src/services/reputationService.ts`](../backend/src/services/reputationService.ts)
- [reviews.md](./reviews.md)
- [leaderboard.md](./leaderboard.md)
- [users.md](./users.md)

## TODO

- [ ] Document reputation decay over time (inactivity penalty)
- [ ] Add reputation impact for maintainer behavior
- [ ] Document appeal process for unfair reputation changes
