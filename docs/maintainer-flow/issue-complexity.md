# Issue Complexity

## Overview

DealVault uses an issue complexity rating system to help contributors gauge effort and to allow maintainers to set appropriate bounty amounts. This document covers the complexity levels and how they are assigned.

## Complexity Levels

| Level | Label | Typical Bounty Range | Description |
|---|---|---|---|
| `easy` | `dv:easy` | $10–$50 | Simple bug fixes, docs, minor UI tweaks |
| `medium` | `dv:medium` | $50–$200 | Feature additions, refactors, moderate scope |
| `hard` | `dv:hard` | $200–$1000+ | Major features, architecture changes, security work |

## Assignment

Complexity is assigned by the maintainer when funding an issue. The selected level is reflected as a label on the GitHub issue via the GitHub App.

## Suggested Bounty

When a maintainer assigns a complexity, the frontend shows a suggested bounty range. This is advisory only.

## Contributor Filtering

Contributors can filter the issue explorer by complexity level to find issues that match their skill level and time availability.

## Related Files

- [`backend/src/models/issue.ts`](../backend/src/models/issue.ts)
- [`backend/src/services/issueService.ts`](../backend/src/services/issueService.ts)
- [issue-management.md](./issue-management.md)
- [github-label-workflow.md](./github-label-workflow.md)
- [explore-issues.md](./explore-issues.md)

## TODO

- [ ] Add `critical` complexity level documentation if implemented
- [ ] Document how complexity affects leaderboard scoring
- [ ] Add label color conventions
