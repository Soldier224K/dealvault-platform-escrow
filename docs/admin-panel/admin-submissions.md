# Admin — Submissions Management

## Overview

This document covers the admin panel's repository submission review workflow, where admins approve or reject maintainer-submitted repositories.

## Submission Queue

Admins view all pending repository submissions at:
```
GET /api/v1/admin/repositories?status=pending
```

Each submission shows:
- GitHub repository URL
- Submitting maintainer's profile
- Submission date
- Repository metadata (stars, language, description) fetched from GitHub API

## Actions

### Approve Submission

```
PATCH /api/v1/admin/repositories/:id/approve
Body: { note?: "Approved — looks like a solid OSS project" }
```

**Effects**:
- Repository status → `approved`
- Maintainer notified by email
- GitHub App labels installed on the repo

### Reject Submission

```
PATCH /api/v1/admin/repositories/:id/reject
Body: { reason: "Repository does not meet activity requirements" }
```

**Effects**:
- Repository status → `rejected`
- Maintainer notified with reason

## Filters

| Filter | Values |
|---|---|
| Status | `pending`, `approved`, `rejected` |
| Date Range | From / To |
| Language | Detected from GitHub |

## Related Files

- [`backend/src/routes/admin/repositories.ts`](../backend/src/routes/admin/repositories.ts)
- [repo-submission.md](./repo-submission.md)
- [repo-approval.md](./repo-approval.md)
- [admin-overview.md](./admin-overview.md)

## TODO

- [ ] Document bulk approval workflow
- [ ] Add automated pre-screening criteria
- [ ] Document what happens to active issues if repo is later revoked
