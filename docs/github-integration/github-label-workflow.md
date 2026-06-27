# GitHub Label Workflow

## Overview

DealVault uses GitHub labels to communicate bounty status directly on GitHub. This document covers the label convention, lifecycle, and automation.

## Label Naming Convention

All DealVault labels are prefixed with `dv:` to avoid conflicts with existing project labels.

## Label Reference

| Label | Color | Applied When |
|---|---|---|
| `dv:funded` | `#00C49F` (green) | Issue is funded with USDC |
| `dv:assigned` | `#0075CA` (blue) | Contributor is assigned |
| `dv:in-review` | `#F9A825` (amber) | Work submitted for review |
| `dv:completed` | `#2DA44E` (dark green) | Work approved, paid out |
| `dv:cancelled` | `#D73A4A` (red) | Issue cancelled |
| `dv:easy` | `#E4E669` | Complexity: Easy |
| `dv:medium` | `#FFA500` | Complexity: Medium |
| `dv:hard` | `#B60205` | Complexity: Hard |

## Label Automation

Labels are applied and removed automatically by the GitHub Bot when issue state changes occur. Maintainers should not manually modify `dv:` labels.

## Label Setup

When a repository is approved, the GitHub Bot automatically creates all `dv:` labels in the repository.

## Related Files

- [`backend/src/services/githubBotService.ts`](../backend/src/services/githubBotService.ts)
- [github-bot.md](./github-bot.md)
- [issue-management.md](./issue-management.md)

## TODO

- [ ] Document label color accessibility considerations
- [ ] Add handling for label deletion by maintainers
- [ ] Document behavior when labels are modified externally
