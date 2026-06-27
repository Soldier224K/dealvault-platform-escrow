# Explore Issues

## Overview

The Issue Explorer is the main discovery interface for contributors. It lists all funded, open bounty issues from approved repositories and provides filtering and search capabilities.

## Filtering Options

| Filter | Options |
|---|---|
| Complexity | `easy`, `medium`, `hard` |
| Bounty Amount | Min / Max range |
| Language / Tech | Detected from repo |
| Status | `open`, `assigned` |
| Sort By | `newest`, `highest bounty`, `ending soon` |

## Issue Card Information

Each issue card displays:
- Repository name and owner
- Issue title and description excerpt
- Bounty amount (USDC)
- Complexity label
- Number of applicants
- Time since posted

## Search

Full-text search across issue titles and descriptions.

## API Endpoint

```
GET /api/v1/issues?complexity=medium&minBounty=50&sort=bounty_desc
```

## Related Files

- [`backend/src/routes/issues.ts`](../backend/src/routes/issues.ts)
- [`frontend/src/app/bounties/page.tsx`](../frontend/src/app/bounties/page.tsx)
- [applying-to-issues.md](./applying-to-issues.md)
- [issue-complexity.md](./issue-complexity.md)

## TODO

- [ ] Document pagination parameters
- [ ] Add tag/category filtering when implemented
- [ ] Document saved search / bookmarks feature if planned
