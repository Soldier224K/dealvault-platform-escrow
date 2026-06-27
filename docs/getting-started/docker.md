# Docker

## Overview

This document covers running the DealVault platform using Docker and Docker Compose. The setup includes containers for the backend API, frontend, PostgreSQL database, and Redis.

## Services

| Service | Image | Port |
|---|---|---|
| `api` | Custom Node.js build | `3001` |
| `frontend` | Custom Next.js build | `3000` |
| `postgres` | `postgres:15` | `5432` |
| `redis` | `redis:7` | `6379` |

## Quick Start

```bash
# Copy env files
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env.local

# Start all services
docker compose up --build

# Start only DB + Redis (for local dev)
docker compose up -d postgres redis
```

## Compose File Location

```
docker/
├── docker-compose.yml
├── docker-compose.prod.yml
└── Dockerfile.backend
└── Dockerfile.frontend
```

## Useful Commands

```bash
# View logs
docker compose logs -f api

# Run migrations inside container
docker compose exec api npm run migrate

# Reset database
docker compose down -v && docker compose up -d postgres
```

## Related Files

- [`docker/docker-compose.yml`](../docker/docker-compose.yml)
- [environment-variables.md](./environment-variables.md)
- [deployment.md](./deployment.md)

## TODO

- [ ] Document production Docker Compose overrides
- [ ] Add health check configurations for each service
- [ ] Document volume mounts and persistence
