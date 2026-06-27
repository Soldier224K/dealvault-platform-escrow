# System Overview

## Overview

This document provides an overview of all major components in the DealVault system and how they interact. It's a good starting point for understanding the platform before diving into specific subsystems.

## Components

### 1. Maintainer Portal
Maintainers register their GitHub repositories, create bounty campaigns, fund issues, and review contributor work. They interact via the frontend and the backend API.

### 2. Contributor Portal
Contributors browse open issues, apply to work on them, submit pull requests, and receive USDC payments upon approval.

### 3. Escrow Vault (Soroban)
Every funded issue has an associated on-chain escrow vault. USDC is locked until the maintainer approves work, after which it's released to the contributor.

### 4. Admin Panel
Internal admin interface for managing user submissions, handling disputes, viewing audit logs, and running KYC overrides.

### 5. GitHub Bot
A GitHub App that creates labels, updates issue comments, and syncs state between GitHub and the DealVault backend.

### 6. KYC System (Sumsub)
Users complete KYC before they can receive payments. The Sumsub integration handles identity verification workflows.

### 7. Notification System
Email + real-time WebSocket notifications inform users of status changes (application approved, work reviewed, payout sent, etc.).

## Data Flow Summary

1. Maintainer submits repo → Admin reviews → Repo approved
2. Maintainer creates campaign and funds issues
3. Contributor applies → Maintainer selects applicant
4. Contributor submits work (PR) → Maintainer reviews
5. On approval: backend triggers smart contract → USDC released to contributor

## Related Files

- [architecture.md](./architecture.md)
- [folder-structure.md](./folder-structure.md)
- [escrow-system.md](./escrow-system.md)
- [github-bot.md](./github-bot.md)

## TODO

- [ ] Add per-component owners/contacts
- [ ] Document SLA expectations for each service
- [ ] Add dependency graph between components
