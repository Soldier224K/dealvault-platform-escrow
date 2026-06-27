# Work Approval

## Overview

After a contributor submits their work (a pull request or completion report), the maintainer reviews and either approves or requests changes. Approval triggers the USDC payout from the escrow vault.

## Work Review Flow

1. Contributor submits work via DealVault + links the PR
2. Maintainer receives a notification
3. Maintainer reviews the PR on GitHub and the submission in DealVault
4. Maintainer clicks "Approve" or "Request Changes"

### On Approval

1. Backend calls the Soroban vault contract `release_funds`
2. USDC is transferred from escrow to contributor's Stellar wallet
3. Issue is marked `completed`
4. Contributor's reputation is updated
5. GitHub issue is closed and labeled `dv:completed`

### On Request Changes

1. Issue stays in `in_review` state
2. Contributor is notified
3. Contributor can re-submit

## Dispute Option

If the contributor believes they are unfairly rejected, they can initiate a dispute. See [disputes.md](./disputes.md).

## Related Files

- [`backend/src/services/payoutService.ts`](../backend/src/services/payoutService.ts)
- [`backend/src/routes/submissions.ts`](../backend/src/routes/submissions.ts)
- [submitting-work.md](./submitting-work.md)
- [disputes.md](./disputes.md)
- [escrow-system.md](./escrow-system.md)

## TODO

- [ ] Document partial approval / split payment scenarios
- [ ] Add timeout policy (what happens if maintainer doesn't review in X days)
- [ ] Document fee deduction at payout time
