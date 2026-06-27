# Dispute Resolution Flow

## Overview

This document provides a detailed step-by-step walkthrough of the dispute resolution process from filing to final resolution.

## Resolution Timeline

| Step | Actor | Deadline |
|---|---|---|
| Dispute filed | Contributor | Within 14 days of rejection |
| Maintainer response | Maintainer | 48 hours |
| Admin review begins | Admin | 2 business days |
| Resolution issued | Admin | 5 business days total |

## Detailed Flow

### Step 1: Contributor Files Dispute

- Contributor submits dispute reason + evidence
- Vault status → `DISPUTED` (funds frozen)
- Maintainer notified via email + in-app notification

### Step 2: Maintainer Response

- Maintainer can submit their own evidence and response notes
- If maintainer doesn't respond in 48h → dispute auto-escalates

### Step 3: Admin Review

- Admin views all evidence from both parties
- Admin may request additional information from either party
- Admin reviews the original issue requirements and the submitted PR

### Step 4: Resolution

- Admin selects a resolution:
  - **Contributor wins**: `release_funds` called on-chain
  - **Maintainer wins**: `refund` called on-chain
- Both parties notified with the decision rationale

## Appeals

Currently there is no formal appeals process. This may change in a future version.

## Related Files

- [disputes.md](./disputes.md)
- [admin-disputes.md](./admin-disputes.md)
- [evidence-storage.md](./evidence-storage.md)

## TODO

- [ ] Add auto-escalation logic for non-responsive maintainers
- [ ] Document edge case: maintainer's GitHub account deleted
- [ ] Add appeals process design
