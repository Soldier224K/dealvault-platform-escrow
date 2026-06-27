# Setup

## Overview

This document covers how to get the DealVault platform running locally for development. It includes cloning the repo, installing dependencies, and running the frontend, backend, and contracts simultaneously.

## Prerequisites

- Node.js >= 18
- pnpm or npm
- Docker & Docker Compose
- Rust + Cargo (for Soroban contracts)
- Stellar CLI (`stellar`)
- PostgreSQL (or use the Docker Compose setup)

## Steps

### 1. Clone the Repository

```bash
git clone https://github.com/your-org/dealvault-platform-escrow.git
cd dealvault-platform-escrow
```

### 2. Install Dependencies

```bash
# Backend
cd backend && npm install

# Frontend
cd ../frontend && npm install
```

### 3. Configure Environment Variables

Copy the example files and fill in required values:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env.local
```

See [environment-variables.md](./environment-variables.md) for all required variables.

### 4. Start the Database

```bash
docker compose up -d postgres
```

### 5. Run Migrations

```bash
cd backend && npm run migrate
```

### 6. Start the Dev Servers

```bash
# Terminal 1 — Backend
cd backend && npm run dev

# Terminal 2 — Frontend
cd frontend && npm run dev
```

## Related Files

- [`backend/package.json`](../backend/package.json)
- [`frontend/package.json`](../frontend/package.json)
- [`docker-compose.yml`](../docker/docker-compose.yml)
- [environment-variables.md](./environment-variables.md)
- [installation.md](./installation.md)
- [docker.md](./docker.md)

## TODO

- [ ] Add setup steps for Soroban contract deployment
- [ ] Document any OS-specific quirks (Windows/Linux)
- [ ] Add troubleshooting section for common setup errors
