# Deployment

## Overview

This document covers how to deploy the DealVault platform to production. It covers building Docker images, running migrations, and applying configuration.

## Deployment Targets

| Component | Deployment Method |
|---|---|
| Backend API | Docker container |
| Frontend | Vercel / Docker container |
| Database | Managed PostgreSQL (e.g., RDS, Supabase) |
| Redis | Managed Redis (e.g., Upstash, ElastiCache) |
| Contracts | Stellar CLI (manual one-time deploy) |

## CI/CD Pipeline

Deployments are triggered automatically via GitHub Actions on merges to `main`.

See: [`.github/workflows/test.yml`](../.github/workflows/test.yml)

## Build Steps

### Backend

```bash
cd backend
docker build -t dealvault-api:latest -f docker/Dockerfile.backend .
docker push <registry>/dealvault-api:latest
```

### Frontend

```bash
cd frontend
npm run build
# Or deploy via Vercel CLI
vercel --prod
```

## Production Checklist

See [deployment-checklist.md](./deployment-checklist.md) before every production deploy.

## Environment

Production environment variables must be set in your deployment platform's secrets manager. See [environment-variables.md](./environment-variables.md).

## Database Migration on Deploy

```bash
DATABASE_URL=<prod_url> npx prisma migrate deploy
```

## Related Files

- [deployment-checklist.md](./deployment-checklist.md)
- [docker.md](./docker.md)
- [environment-variables.md](./environment-variables.md)
- [operations.md](./operations.md)

## TODO

- [ ] Document blue/green deployment strategy
- [ ] Add rollback procedure
- [ ] Document CDN configuration for frontend
