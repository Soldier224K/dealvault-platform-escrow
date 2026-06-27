# Installation

## Overview

This document provides a detailed step-by-step installation guide for the DealVault platform, including all system-level dependencies required before running the project.

## System Dependencies

### Node.js

```bash
# Using nvm (recommended)
nvm install 18
nvm use 18
```

### pnpm / npm

```bash
npm install -g pnpm
```

### Rust & Cargo (for Soroban)

```bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
rustup target add wasm32-unknown-unknown
```

### Stellar CLI

```bash
cargo install --locked stellar-cli
```

### PostgreSQL

```bash
# macOS
brew install postgresql
brew services start postgresql

# Ubuntu
sudo apt install postgresql postgresql-contrib
```

### Redis

```bash
# macOS
brew install redis
brew services start redis
```

## Project Installation

```bash
# 1. Clone
git clone https://github.com/your-org/dealvault-platform-escrow.git
cd dealvault-platform-escrow

# 2. Install backend deps
cd backend && npm install && cd ..

# 3. Install frontend deps
cd frontend && npm install && cd ..
```

## Related Files

- [`backend/package.json`](../backend/package.json)
- [`frontend/package.json`](../frontend/package.json)
- [setup.md](./setup.md)
- [docker.md](./docker.md)

## TODO

- [ ] Add Windows installation guide
- [ ] Document exact Rust/Stellar CLI version requirements
- [ ] Add installation verification steps (health checks)
