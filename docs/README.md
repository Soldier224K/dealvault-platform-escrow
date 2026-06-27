# DealVault Platform — Documentation

## Overview

Welcome to the official documentation for the **DealVault Platform** — a decentralized escrow and bounty system built on the Stellar network.

---

## 📁 Documentation Index

### 🚀 Getting Started — [`getting-started/`](./getting-started/)
- [setup.md](./getting-started/setup.md) — Local development setup
- [environment-variables.md](./getting-started/environment-variables.md) — All environment variables
- [installation.md](./getting-started/installation.md) — Step-by-step installation
- [docker.md](./getting-started/docker.md) — Docker / container setup

### 🏗 Architecture — [`architecture/`](./architecture/)
- [architecture.md](./architecture/architecture.md) — High-level system architecture
- [system-overview.md](./architecture/system-overview.md) — Component overview
- [folder-structure.md](./architecture/folder-structure.md) — Monorepo structure
- [tech-stack.md](./architecture/tech-stack.md) — Technologies used

### 🔐 Authentication — [`authentication/`](./authentication/)
- [auth.md](./authentication/auth.md) — Auth system overview
- [github-oauth.md](./authentication/github-oauth.md) — GitHub OAuth flow
- [jwt-tokens.md](./authentication/jwt-tokens.md) — JWT token handling
- [session-management.md](./authentication/session-management.md) — Session lifecycle

### 👤 User Management — [`user-management/`](./user-management/)
- [users.md](./user-management/users.md) — User model and lifecycle
- [roles.md](./user-management/roles.md) — Role-based access control
- [kyc-verification.md](./user-management/kyc-verification.md) — KYC verification flow
- [kyc-sumsub-integration.md](./user-management/kyc-sumsub-integration.md) — Sumsub integration
- [profile.md](./user-management/profile.md) — User profile management

### 🛠 Maintainer Flow — [`maintainer-flow/`](./maintainer-flow/)
- [maintainer-overview.md](./maintainer-flow/maintainer-overview.md) — Maintainer role overview
- [repo-submission.md](./maintainer-flow/repo-submission.md) — Submitting a repo
- [repo-approval.md](./maintainer-flow/repo-approval.md) — Repo approval process
- [funding-types.md](./maintainer-flow/funding-types.md) — Funding models
- [self-funding.md](./maintainer-flow/self-funding.md) — Self-funded repos
- [issue-management.md](./maintainer-flow/issue-management.md) — Managing issues
- [issue-complexity.md](./maintainer-flow/issue-complexity.md) — Complexity ratings
- [applicant-review.md](./maintainer-flow/applicant-review.md) — Reviewing applicants
- [work-approval.md](./maintainer-flow/work-approval.md) — Approving submitted work

### 👩‍💻 Contributor Flow — [`contributor-flow/`](./contributor-flow/)
- [contributor-overview.md](./contributor-flow/contributor-overview.md) — Contributor role overview
- [explore-issues.md](./contributor-flow/explore-issues.md) — Browsing available issues
- [applying-to-issues.md](./contributor-flow/applying-to-issues.md) — Application process
- [submitting-work.md](./contributor-flow/submitting-work.md) — Work submission
- [getting-paid.md](./contributor-flow/getting-paid.md) — Payment process

### 📣 Campaigns — [`campaigns/`](./campaigns/)
- [campaigns.md](./campaigns/campaigns.md) — Campaign system overview
- [campaign-budget.md](./campaigns/campaign-budget.md) — Budget allocation
- [campaign-flow.md](./campaigns/campaign-flow.md) — Campaign lifecycle
- [issue-rollover.md](./campaigns/issue-rollover.md) — Issue rollover logic

### 💰 Escrow & Payments — [`escrow-payments/`](./escrow-payments/)
- [escrow-system.md](./escrow-payments/escrow-system.md) — Escrow overview
- [soroban-contract.md](./escrow-payments/soroban-contract.md) — Soroban smart contract
- [contract-functions.md](./escrow-payments/contract-functions.md) — Contract function reference
- [usdc-payments.md](./escrow-payments/usdc-payments.md) — USDC payment handling
- [stellar-network.md](./escrow-payments/stellar-network.md) — Stellar network integration
- [fee-structure.md](./escrow-payments/fee-structure.md) — Platform fee breakdown
- [wallet-connection.md](./escrow-payments/wallet-connection.md) — Wallet connection flow
- [financials.md](./escrow-payments/financials.md) — Financial reporting

### 📜 Smart Contracts — [`smart-contracts/`](./smart-contracts/)
- [contract-overview.md](./smart-contracts/contract-overview.md) — Smart contract overview
- [contract-deployment.md](./smart-contracts/contract-deployment.md) — Deployment guide
- [contract-testing.md](./smart-contracts/contract-testing.md) — Contract tests
- [VAULT_API.md](./smart-contracts/VAULT_API.md) — Vault contract API
- [vault-state-machine.md](./smart-contracts/vault-state-machine.md) — State machine diagram

### 🛡 Admin Panel — [`admin-panel/`](./admin-panel/)
- [admin-overview.md](./admin-panel/admin-overview.md) — Admin panel overview
- [admin-auth.md](./admin-panel/admin-auth.md) — Admin authentication
- [admin-submissions.md](./admin-panel/admin-submissions.md) — Submission management
- [admin-campaigns.md](./admin-panel/admin-campaigns.md) — Campaign management
- [admin-disputes.md](./admin-panel/admin-disputes.md) — Dispute management
- [audit-logging.md](./admin-panel/audit-logging.md) — Audit log system
- [audit-logs.md](./admin-panel/audit-logs.md) — Audit log reference
- [ADMIN_USER_MANAGEMENT_API.md](./admin-panel/ADMIN_USER_MANAGEMENT_API.md) — Admin user API

### 📡 API Docs — [`api-docs/`](./api-docs/)
- [API_PATTERNS.md](./api-docs/API_PATTERNS.md) — API design patterns
- [API_VERSIONING.md](./api-docs/API_VERSIONING.md) — Versioning strategy
- [api-keys.md](./api-docs/api-keys.md) — API key management
- [openapi.yaml](./api-docs/openapi.yaml) — OpenAPI 3.0 spec
- [webhooks.md](./api-docs/webhooks.md) — Webhook reference
- [notifications-api.md](./api-docs/notifications-api.md) — Notifications API
- [TRANSACTION_API.md](./api-docs/TRANSACTION_API.md) — Transaction API

### ⚖️ Dispute System — [`dispute-system/`](./dispute-system/)
- [disputes.md](./dispute-system/disputes.md) — Dispute system overview
- [dispute-resolution-flow.md](./dispute-system/dispute-resolution-flow.md) — Resolution workflow
- [evidence-storage.md](./dispute-system/evidence-storage.md) — Evidence handling

### 🤖 GitHub Integration — [`github-integration/`](./github-integration/)
- [github-bot.md](./github-integration/github-bot.md) — GitHub bot setup
- [github-issue-sync.md](./github-integration/github-issue-sync.md) — Issue sync
- [github-label-workflow.md](./github-integration/github-label-workflow.md) — Label automation
- [github-webhook.md](./github-integration/github-webhook.md) — Webhook handling

### 🔔 Notifications — [`notifications/`](./notifications/)
- [notifications.md](./notifications/notifications.md) — Notification system
- [email-notifications.md](./notifications/email-notifications.md) — Email notifications
- [realtime-notifications.md](./notifications/realtime-notifications.md) — Real-time notifications

### ⭐ Reputation & Reviews — [`reputation-reviews/`](./reputation-reviews/)
- [reputation-system.md](./reputation-reviews/reputation-system.md) — Reputation scoring
- [reviews.md](./reputation-reviews/reviews.md) — Review system
- [leaderboard.md](./reputation-reviews/leaderboard.md) — Contributor leaderboard

### 🗄 Database — [`database/`](./database/)
- [database-schema.md](./database/database-schema.md) — DB schema reference
- [database-migrations.md](./database/database-migrations.md) — Migration guide
- [models.md](./database/models.md) — Data models

### 🔒 Security — [`security/`](./security/)
- [security.md](./security/security.md) — Security overview
- [security-ci.md](./security/security-ci.md) — CI security checks
- [SECURITY_INTEGRATION_TESTS.md](./security/SECURITY_INTEGRATION_TESTS.md) — Security test suite
- [privacy-logging.md](./security/privacy-logging.md) — Privacy & logging
- [cors.md](./security/cors.md) — CORS configuration

### 🌟 Stellar Specific — [`stellar-specific/`](./stellar-specific/)
- [STELLAR_SDK_INTEGRATION.md](./stellar-specific/STELLAR_SDK_INTEGRATION.md) — SDK integration guide
- [STELLAR_SDK_REGRESSION_SUITE.md](./stellar-specific/STELLAR_SDK_REGRESSION_SUITE.md) — Regression tests
- [stellar-horizon-events.md](./stellar-specific/stellar-horizon-events.md) — Horizon event handling
- [stellar-wallet-integration.md](./stellar-specific/stellar-wallet-integration.md) — Wallet integration

### 🧪 Testing — [`testing/`](./testing/)
- [testing.md](./testing/testing.md) — Testing overview
- [testing-db.md](./testing/testing-db.md) — Database testing
- [performance-testing.md](./testing/performance-testing.md) — Performance tests
- [contract-testing.md](./testing/contract-testing.md) — Contract testing

### 🚢 Deployment — [`deployment/`](./deployment/)
- [deployment.md](./deployment/deployment.md) — Deployment guide
- [deployment-checklist.md](./deployment/deployment-checklist.md) — Pre-deploy checklist
- [operations.md](./deployment/operations.md) — Operations runbook
- [operations-metrics.md](./deployment/operations-metrics.md) — Metrics & monitoring
- [error-handling.md](./deployment/error-handling.md) — Error handling patterns
- [feature-flags.md](./deployment/feature-flags.md) — Feature flag system

### ⚙️ Jobs & Background — [`jobs-background/`](./jobs-background/)
- [jobs.md](./jobs-background/jobs.md) — Job queue overview
- [cron-jobs.md](./jobs-background/cron-jobs.md) — Scheduled cron jobs
- [event-processing.md](./jobs-background/event-processing.md) — Event processing pipeline

---

## Related Files

- [`backend/`](../backend/) — Express API server
- [`frontend/`](../frontend/) — Next.js frontend
- [`contracts/`](../contracts/) — Soroban smart contracts
- [`docker/`](../docker/) — Docker configurations

---

_Last updated: June 2026_
