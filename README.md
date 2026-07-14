<div align="center">
<img width="2103" height="748" alt="ChatGPT Image Jun 27, 2026, 05_55_57 PM" src="https://github.com/user-attachments/assets/27fbefdb-4ae2-4cfe-8941-15f16331806b" />

<h1>DealVault</h1>

<p><strong>Enterprise-Grade Escrow Infrastructure for Open Source Bounties, Freelance Contracts, and Global Payments on Stellar.</strong></p>

<p>Lock funds before work begins. Release payments automatically and securely through Soroban smart contracts.</p>

<br/>

<p>
  <a href="https://opensource.org/licenses/MIT">
    <img src="https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square" alt="MIT License" />
  </a>
  <a href="#">
    <img src="https://img.shields.io/badge/Network-Stellar-7B2FBE?style=flat-square&logo=stellar&logoColor=white" alt="Stellar" />
  </a>
  <a href="#">
    <img src="https://img.shields.io/badge/Smart%20Contracts-Soroban-FF6B35?style=flat-square" alt="Soroban" />
  </a>
  <a href="#">
    <img src="https://img.shields.io/badge/Asset-USDC-2775CA?style=flat-square" alt="USDC" />
  </a>
  <a href="#">
    <img src="https://img.shields.io/badge/Status-Testnet-green?style=flat-square" alt="Status" />
  </a>
  <a href="#">
    <img src="https://img.shields.io/badge/PRs-Welcome-brightgreen?style=flat-square" alt="PRs Welcome" />
  </a>
</p>

<br/>

<p>
  <a href="#-overview">Overview</a> ·
  <a href="#-how-it-works">How It Works</a> ·
  <a href="#-smart-contract-infrastructure">Smart Contracts</a> ·
  <a href="#-technology-stack">Tech Stack</a> ·
  <a href="#-getting-started">Getting Started</a>
</p>

</div>

---

## 📌 Overview

**DealVault** is a robust, decentralized escrow platform built on [Stellar](https://stellar.org) and [Soroban](https://soroban.stellar.org).

We solve the trust barrier in global remote work. Project owners lock funds in an immutable smart contract before work begins — ensuring contributors, freelancers, and contractors have **100% guaranteed payment** the moment their agreed-upon conditions are met. 

> _"Every task should have verified funding. Every contributor should have payment protection."_

---

## 🔄 How It Works

```text
 Maintainer / Client                          Contributor / Freelancer
        │                                               │
        │  1. Creates deal with terms                   │
        │  2. Deposits USDC into Soroban escrow         │
        │     ┌─────────────────────────────┐           │
        │     │   🔐 Escrow Smart Contract  │           │
        │     │   Funds locked on-chain     │           │
        │     └─────────────────────────────┘           │
        │                                               │
        │  3. Sees verified funding ────────────────────│
        │                                               │  4. Applies & gets selected
        │                                               │  5. Completes the work
        │                                               │  6. Submits deliverables
        │  7. Reviews & approves ◄──────────────────────│
        │     ┌─────────────────────────────┐           │
        │     │   Contract auto-releases    │           │
        │     │   98 USDC → Contributor     │───────────│
        │     │    2 USDC → DealVault fee   │           │
        │     └─────────────────────────────┘           │
```

### Deal Lifecycle (Backend State Machine)

```text
CREATED → ACCEPTED → FUNDED → IN_PROGRESS → SUBMITTED → APPROVED → RELEASED
                                                 │
                                                 └──→ DISPUTED → RELEASED / REFUNDED (admin)
```

---

## 🔐 Smart Contract Infrastructure

DealVault takes security seriously. Our Soroban escrow contract (`contracts/`) holds USDC and enforces rigorous payment rules. It is designed to be **hardened, optimized, and thoroughly tested**.

### Core Entry Points

| Function | Caller | Description |
|---|---|---|
| `fund_escrow` | Maintainer | Locks USDC; persists deal, fee destination, and refund admin |
| `release_funds` | Maintainer | Releases 98% to contributor, 2% to the platform wallet stored at fund time |
| `refund_maintainer` | Admin | Refunds the full amount on dispute |

### Security & Hardening Features

- **Settle-Once State Guards:** Prevents double-spending, double-releases, or double-refunds by managing exact enum states (`DealState`).
- **Checked Arithmetic:** Strict `i128` math that inherently avoids silent overflows.
- **Immutable Admin Allocation:** Fee destinations and refund authorities are locked at the funding stage, preventing bad actors from altering payout routes later.
- **Typed Storage Keys:** Namespaced data models eliminate key-collision attacks.
- **Audit Tooling:** Fully integrated `deny.toml` ensuring supply-chain security by banning vulnerable, incompatible, or improperly licensed Rust crates.

### Contract Directory Structure

Our smart contract workspace is built following enterprise standards:
- **`contracts/src/`**: Contains the core logic (`lib.rs`) and extensive testing suites (`test.rs`).
- **`contracts/benchmarks/`**: Boilerplate environment for future gas and execution cost benchmarking.
- **`contracts/CONTRACT_ABI.md`**: Deep-dive documentation on all contract arguments and state logic.
- **`contracts/BENCHMARKS.md`**: Resource usage breakdowns (gas, reads, writes) for the Stellar Testnet.
- **`contracts/Makefile`**: Simplified DevOps workflows (`make test`, `make build`, `make lint`).

### Fee Structure Example

```text
Deal amount:        100 USDC
Platform fee (2%):    2 USDC  → DealVault platform wallet
Contributor gets:    98 USDC  → Auto-released by contract
Stellar gas:        ~0.00001 XLM  → Network only
```

---

## 🏗️ Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Frontend** | Next.js 14 (App Router) · React 18 · TypeScript | User interface |
| **Backend** | Node.js 20 · Express 5 · Mongoose 9 | API · metadata · bounty bot |
| **Database** | MongoDB | Users · deals · issues |
| **Smart Contract** | Soroban (Rust, `no_std`) | Escrow logic · fund locking |
| **Network** | Stellar (testnet) | Settlement layer |
| **Asset** | USDC (`i128` amounts) | Escrow currency |
| **Wallet** | Stellar Wallets Kit | Wallet connection |
| **Infra** | Docker Compose · GitHub Actions CI | Deploys, formatting & testing |

---

## 🚀 Getting Started

### Prerequisites

- Node.js ≥ 20
- MongoDB (local or Atlas)
- Rust + [`stellar-cli`](https://developers.stellar.org/docs/tools/cli) (for contract development)
- Docker (optional)

### Backend

```bash
cd backend
cp .env.example .env      # fill in MONGODB_URI, JWT_SECRET, GitHub App creds
npm install
npm run dev               # http://localhost:5000
```

### Frontend

```bash
cd frontend
npm install
npm run dev               # http://localhost:3000
```

Set `NEXT_PUBLIC_API_URL` to point at the backend (defaults assume `http://localhost:5000/api`).

### Contract Compilation & Deployment

```bash
cd contracts
make build

stellar contract deploy \
  --wasm target/wasm32-unknown-unknown/release/dealvault_escrow.wasm \
  --source-account alice \
  --network testnet \
  --alias dealvault_escrow
```

---

## 🧪 Testing and CI

The DealVault repository requires 100% passing tests across all layers before merging any pull request.

```bash
# Backend (Jest + in-memory MongoDB)
cd backend
npm test && npm run test:coverage

# Smart Contract (Soroban Rust Testutils)
cd contracts
make test
```

Our robust CI/CD pipeline (`.github/workflows/test.yml`) ensures:
1. Backend tests and coverage are verified.
2. Frontend dependencies are validated and type-checked via TypeScript.
3. Soroban smart contracts pass the rigorous unit tests covering funding, releases, disputes, and zero-amount assertions.
4. Security Audits are performed across all packages via `npm audit` and `cargo deny`.

---

## 🤝 Contributing

Contributions are welcome. Please open an issue first to discuss what you'd like to change.

1. Fork the repository
2. Create your feature branch — `git checkout -b feature/your-feature`
3. Commit your changes — `git commit -m 'feat: your feature'`
4. Push to the branch — `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📄 License

MIT © DealVault Contributors

<div align="center">
<br/>
<b>Built on Stellar · Powered by Soroban · Secured by USDC</b>
<br/><br/>
<a href="#">⭐ Star this repo if DealVault helped you</a>
</div>
