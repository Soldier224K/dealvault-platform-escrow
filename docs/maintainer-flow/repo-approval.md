# Repository Approval

## Overview

After a maintainer submits a repository, an admin reviews and approves or rejects it. This document covers the approval workflow from the admin's perspective.

## Approval Criteria

Admins evaluate:
- Is the repository a legitimate open-source project?
- Does the maintainer appear to be a genuine owner/contributor?
- Are there any red flags (spam, abuse, duplicate, etc.)?

## Approval Flow

1. Admin views pending submissions in the admin panel
2. Admin clicks "Approve" or "Reject" with an optional note
3. Backend updates submission status
4. Maintainer is notified via email

## On Approval

- Repository record is activated in the database
- GitHub App labels are applied to the repo
- Maintainer can now create campaigns and fund issues

## On Rejection

- Maintainer is notified with the reason
- Maintainer may re-submit after addressing concerns

## Related Files

- [`backend/src/routes/admin/repositories.ts`](../backend/src/routes/admin/repositories.ts)
- [repo-submission.md](./repo-submission.md)
- [admin-submissions.md](./admin-submissions.md)

## TODO

- [ ] Document notification email content for approval/rejection
- [ ] Add automated checks to pre-screen submissions
- [ ] Document the appeals process
