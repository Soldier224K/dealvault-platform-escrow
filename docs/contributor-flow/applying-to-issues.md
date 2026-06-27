# Applying to Issues

## Overview

This document explains how contributors apply to funded bounty issues on DealVault, including the application form, submission rules, and what happens after submitting.

## Application Requirements

- Contributor must have a linked Stellar wallet
- Contributor must have completed KYC (or can apply before KYC, but must complete before payout)
- One application per issue per contributor

## Application Form

| Field | Required | Description |
|---|---|---|
| Cover message | Yes | Why you're a good fit for this issue |
| Estimated time | Yes | How long you expect to complete the work |
| Relevant links | No | Past work, GitHub PRs, portfolio |

## Submission Flow

1. Contributor clicks "Apply" on an issue detail page
2. Fills in the application form
3. Submits
4. Application record created with status `pending`
5. Maintainer is notified

## Application Status

| Status | Description |
|---|---|
| `pending` | Awaiting maintainer review |
| `selected` | Contributor chosen to work on the issue |
| `rejected` | Not selected |
| `withdrawn` | Contributor withdrew their application |

## After Applying

- Contributor can track the status in "My Applications"
- Contributor is notified when a decision is made

## Related Files

- [`backend/src/routes/applications.ts`](../backend/src/routes/applications.ts)
- [`frontend/src/app/bounties/my/page.tsx`](../frontend/src/app/bounties/my/page.tsx)
- [explore-issues.md](./explore-issues.md)
- [applicant-review.md](./applicant-review.md)

## TODO

- [ ] Document application withdrawal flow
- [ ] Add validation rules (min message length, etc.)
- [ ] Document behavior when the same issue re-opens after cancellation
