# Architecture

## Overview

DealVault is a decentralized bounty and escrow platform. This document describes the high-level architecture across the frontend, backend API, smart contracts, and external integrations.

## System Diagram

```
┌─────────────────────────────────────────────────────┐
│                   Frontend (Next.js)                │
│   - Auth UI, Bounty Explorer, Contributor Portal    │
│   - Wallet integration (Freighter / WalletConnect)  │
└────────────────────────┬────────────────────────────┘
                         │ REST / WebSocket
┌────────────────────────▼────────────────────────────┐
│                 Backend API (Express)               │
│   - Auth, Users, Repos, Issues, Campaigns           │
│   - GitHub integration, KYC, Disputes, Emails       │
│   - Job Queue (Bull/Redis), Cron Jobs               │
└───────┬───────────────────────────┬─────────────────┘
        │ PostgreSQL                │ Stellar SDK
┌───────▼──────────┐     ┌─────────▼──────────────────┐
│   PostgreSQL DB  │     │   Soroban Smart Contracts  │
│   (primary data) │     │   (escrow vault, USDC)     │
└──────────────────┘     └────────────────────────────┘
```

## Key Layers

### Frontend
Next.js 14 application. Handles rendering, wallet interactions (Freighter), and communicates with the backend via REST API.

### Backend API
Express.js server with PostgreSQL. Manages business logic, coordinates GitHub webhooks, triggers contract calls, handles KYC with Sumsub, and sends emails.

### Smart Contracts
Soroban (Rust-based) contracts deployed on the Stellar network. The `VaultContract` manages USDC escrow for each bounty issue.

### External Integrations
- **GitHub App** — syncs issues, labels, pull requests
- **Sumsub** — KYC identity verification
- **Stellar/Horizon** — transaction submission and monitoring
- **SendGrid** — transactional emails

## Related Files

- [`backend/src/`](../backend/src/)
- [`frontend/src/`](../frontend/src/)
- [`contracts/`](../contracts/)
- [system-overview.md](./system-overview.md)
- [tech-stack.md](./tech-stack.md)

## TODO

- [ ] Add sequence diagrams for core flows (bounty creation, payout)
- [ ] Document load balancing and scaling strategy
- [ ] Add data flow diagram for KYC
