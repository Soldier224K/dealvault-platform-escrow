# Reviews

## Overview

After a bounty issue is completed, maintainers can leave a review of the contributor's work. Reviews contribute to the contributor's reputation score.

## Review Fields

| Field | Type | Description |
|---|---|---|
| Rating | 1–5 stars | Overall quality of work |
| Comment | Text (optional) | Written feedback |
| Tags | Array | e.g., "fast", "communicative", "thorough" |

## Review Submission

Reviews are submitted by the maintainer after approving the contributor's work:

```
POST /api/v1/issues/:id/review
Body: { rating: 5, comment: "Excellent work, fast turnaround!", tags: ["thorough"] }
```

## Visibility

- Reviews are public on the contributor's profile
- Contributors cannot delete reviews
- Maintainers can edit reviews within 7 days of submission

## Impact on Reputation

A 5-star review adds **+15 points** to the contributor's reputation score. See [reputation-system.md](./reputation-system.md).

## Related Files

- [`backend/src/routes/reviews.ts`](../backend/src/routes/reviews.ts)
- [reputation-system.md](./reputation-system.md)
- [work-approval.md](./work-approval.md)

## TODO

- [ ] Document review tags catalog
- [ ] Add contributor response/reply to reviews
- [ ] Document review moderation by admin
