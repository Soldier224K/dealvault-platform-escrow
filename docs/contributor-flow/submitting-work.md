# Submitting Work

## Overview

Once a contributor has been assigned to an issue and completed the work, they submit it for review via DealVault. This document covers the submission process, required fields, and what happens next.

## When to Submit

- Work should be submitted after opening a pull request on the GitHub repository
- The PR should address the issue as described in the bounty

## Submission Form

| Field | Required | Description |
|---|---|---|
| Pull Request URL | Yes | Link to the GitHub PR |
| Summary | Yes | Brief description of what was done |
| Notes for maintainer | No | Any caveats, known issues, or context |

## Submission Flow

1. Contributor opens their assigned issue in the dashboard
2. Clicks "Submit Work"
3. Fills in the PR link and summary
4. Clicks "Submit"
5. Issue status changes to `in_review`
6. Maintainer is notified

## After Submission

- Maintainer will review the PR and the submission notes
- Maintainer may approve, request changes, or reject
- Contributor can re-submit after addressing change requests

## Related Files

- [`backend/src/routes/submissions.ts`](../backend/src/routes/submissions.ts)
- [`backend/src/services/submissionService.ts`](../backend/src/services/submissionService.ts)
- [work-approval.md](./work-approval.md)
- [getting-paid.md](./getting-paid.md)

## TODO

- [ ] Document auto-submission when a PR is merged (GitHub webhook trigger)
- [ ] Add validation for valid GitHub PR URL format
- [ ] Document what happens if the PR is closed before approval
