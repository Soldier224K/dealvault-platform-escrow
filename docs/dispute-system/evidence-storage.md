# Evidence Storage

## Overview

When a dispute is raised, both the contributor and the maintainer can submit evidence to support their case. This document covers how evidence is collected, stored, and accessed.

## Evidence Types

| Type | Description |
|---|---|
| Text | Written explanation or rebuttal |
| File upload | Screenshots, documents, logs |
| URL | Links to GitHub PRs, comments, commits |

## Upload Limits

- Max file size: **10 MB** per file
- Max files per party: **5**
- Accepted formats: `.png`, `.jpg`, `.pdf`, `.txt`, `.md`

## Storage

Evidence files are stored in cloud object storage (S3-compatible). Files are:
- Stored with private access (not publicly accessible)
- Only accessible to the dispute parties and admins
- Deleted 90 days after dispute resolution

## Evidence Submission

```
POST /api/v1/disputes/:id/evidence
Content-Type: multipart/form-data
Body: { file, description }
```

Or for text/URL evidence:

```
POST /api/v1/disputes/:id/evidence
Content-Type: application/json
Body: { type: "url", content: "https://github.com/..." }
```

## Related Files

- [`backend/src/services/evidenceService.ts`](../backend/src/services/evidenceService.ts)
- [disputes.md](./disputes.md)
- [dispute-resolution-flow.md](./dispute-resolution-flow.md)

## TODO

- [ ] Document S3 bucket configuration and access policies
- [ ] Add virus scanning for uploaded files
- [ ] Document evidence retention and deletion schedule
