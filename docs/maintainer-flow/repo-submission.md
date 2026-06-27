# Repository Submission

## Overview

Before a maintainer can fund issues on their repository, the repository must be submitted to DealVault for review. This document covers the submission process, required fields, and validation checks.

## Submission Requirements

- The submitting user must have the `maintainer` role
- The repository must be a valid, public GitHub repository
- The maintainer must be an owner or admin of the repository
- The GitHub App must be installed on the repository

## Submission Flow

1. Maintainer navigates to "Submit Repository" in the dashboard
2. Fills in the repo URL and optionally a description
3. Backend validates:
   - Repo exists on GitHub
   - Submitter has admin access to the repo
   - Repo hasn't been submitted before
4. Submission record created with status `pending`
5. Admin reviews and approves or rejects

## Submission Status

| Status | Description |
|---|---|
| `pending` | Awaiting admin review |
| `approved` | Repo is active on DealVault |
| `rejected` | Submission denied |

## API Endpoint

```
POST /api/v1/repositories
Body: { githubUrl, description }
```

## Related Files

- [`backend/src/routes/repositories.ts`](../backend/src/routes/repositories.ts)
- [`backend/src/services/repoService.ts`](../backend/src/services/repoService.ts)
- [repo-approval.md](./repo-approval.md)
- [maintainer-overview.md](./maintainer-overview.md)

## TODO

- [ ] Document GitHub App installation requirement in detail
- [ ] Add validation error codes and messages
- [ ] Document re-submission after rejection
