# Applicant Review

## Overview

Once a funded issue has received applications from contributors, the maintainer reviews them and selects one to assign the work. This document covers the applicant review workflow.

## Application Fields

Each application includes:
- Contributor's GitHub profile and reputation score
- Cover message / proposal
- Estimated time to complete
- Relevant past work links

## Review Flow

1. Maintainer receives a notification when applications arrive
2. Navigates to the issue in the dashboard
3. Views all applicants side-by-side
4. Selects one applicant and clicks "Assign"
5. Other applicants are notified they were not selected
6. GitHub issue is labeled `dv:assigned`

## Applicant Limits

Each issue may have a configurable maximum number of applicants (default: 10).

## Selection Criteria (Suggested)

- Reputation score and past completions
- Quality of proposal
- Estimated timeline vs complexity

## Related Files

- [`backend/src/routes/applications.ts`](../backend/src/routes/applications.ts)
- [`backend/src/services/applicationService.ts`](../backend/src/services/applicationService.ts)
- [applying-to-issues.md](./applying-to-issues.md)
- [issue-management.md](./issue-management.md)
- [reputation-system.md](./reputation-system.md)

## TODO

- [ ] Document multi-select (hiring multiple contributors for one issue)
- [ ] Add applicant ranking/sorting options
- [ ] Document notification emails sent to rejected applicants
