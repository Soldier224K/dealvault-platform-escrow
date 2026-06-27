# Environment Variables

## Overview

This document lists all environment variables required to run the DealVault platform. Variables are grouped by service (backend, frontend, contracts).

## Backend Variables

| Variable | Description | Example |
|---|---|---|
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://user:pass@localhost:5432/dealvault` |
| `JWT_SECRET` | Secret for signing JWTs | `supersecretkey` |
| `JWT_EXPIRES_IN` | JWT expiry duration | `7d` |
| `GITHUB_CLIENT_ID` | GitHub OAuth app client ID | `Iv1.abc123` |
| `GITHUB_CLIENT_SECRET` | GitHub OAuth app client secret | `secret` |
| `GITHUB_WEBHOOK_SECRET` | Secret for validating GitHub webhooks | `webhooksecret` |
| `STELLAR_NETWORK` | Stellar network to use | `testnet` or `mainnet` |
| `STELLAR_HORIZON_URL` | Horizon API URL | `https://horizon-testnet.stellar.org` |
| `CONTRACT_ID` | Deployed Soroban vault contract ID | `C...` |
| `SUMSUB_APP_TOKEN` | Sumsub KYC app token | `sbx-...` |
| `SUMSUB_SECRET_KEY` | Sumsub KYC secret key | `...` |
| `SENDGRID_API_KEY` | SendGrid email API key | `SG.xxx` |
| `PORT` | Port for the API server | `3001` |
| `NODE_ENV` | Environment mode | `development` / `production` |
| `REDIS_URL` | Redis connection URL (for jobs/sessions) | `redis://localhost:6379` |

## Frontend Variables

| Variable | Description | Example |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | Backend API base URL | `http://localhost:3001/api/v1` |
| `NEXT_PUBLIC_STELLAR_NETWORK` | Stellar network for wallet | `testnet` |
| `NEXT_PUBLIC_CONTRACT_ID` | Vault contract address | `C...` |

## Related Files

- [`backend/.env.example`](../backend/.env.example)
- [`frontend/.env.example`](../frontend/.env.example)
- [setup.md](./setup.md)
- [docker.md](./docker.md)

## TODO

- [ ] Document all Sumsub environment variables in detail
- [ ] Add variable validation logic reference
- [ ] Document secrets rotation procedure
