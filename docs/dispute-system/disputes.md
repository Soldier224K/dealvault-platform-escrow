# Disputes

## Overview

The DealVault dispute system allows contributors to escalate disagreements with maintainers when they believe their work was unjustly rejected. Disputes are reviewed and resolved by the DealVault admin team.

## When to Raise a Dispute

A contributor may raise a dispute if:
- Their work was rejected but clearly fulfilled the issue requirements
- The maintainer is unresponsive after work submission
- The maintainer requested changes that go beyond the original issue scope

## Dispute Flow

1. Contributor clicks "Raise Dispute" on their submitted work
2. Fills in a dispute reason and uploads evidence
3. Dispute is created with status `open`
4. Vault is **frozen** — funds cannot be released or refunded until resolution
5. Maintainer is notified and given 48 hours to respond
6. Admin reviews evidence from both parties
7. Admin resolves: funds go to contributor or refunded to maintainer

## Dispute Limitations

- Only one active dispute per issue
- Disputes must be raised within **14 days** of work rejection
- Frivolous disputes may affect reputation score

## Related Files

- [dispute-resolution-flow.md](./dispute-resolution-flow.md)
- [evidence-storage.md](./evidence-storage.md)
- [admin-disputes.md](./admin-disputes.md)
- [vault-state-machine.md](./vault-state-machine.md)

## TODO

- [ ] Document the 48-hour maintainer response window
- [ ] Add dispute form fields specification
- [ ] Document how dispute outcomes affect reputation
