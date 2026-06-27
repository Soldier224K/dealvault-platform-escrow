# Deployment Checklist

## Overview

This checklist must be completed before every production deployment. Do not skip steps.

## Pre-Deploy

- [ ] All tests pass on CI (`npm run test`)
- [ ] No high/critical npm audit vulnerabilities
- [ ] Environment variables verified in production secrets manager
- [ ] Database migrations reviewed and tested on staging
- [ ] Feature flags set correctly for the release
- [ ] CHANGELOG or release notes prepared
- [ ] Team notified of upcoming deployment

## Deploy

- [ ] Create a Git tag for the release (`git tag v1.x.x`)
- [ ] Docker images built and pushed to registry
- [ ] Database migrations applied: `npx prisma migrate deploy`
- [ ] Backend deployed and health check passes: `GET /api/v1/health`
- [ ] Frontend deployed and loads correctly
- [ ] GitHub App webhook URL still points to production endpoint

## Post-Deploy

- [ ] Monitor error rate in logs for 15 minutes
- [ ] Verify key user flows work (login, browse issues, apply)
- [ ] Check Stellar transaction submission still works
- [ ] Confirm email delivery is working
- [ ] Close the deployment ticket / PR

## Rollback

If issues are detected:
1. Revert to the previous Docker image tag
2. If DB migration was applied, run the rollback migration
3. Notify the team

## Related Files

- [deployment.md](./deployment.md)
- [operations.md](./operations.md)
- [feature-flags.md](./feature-flags.md)

## TODO

- [ ] Automate checklist items where possible (health checks, smoke tests)
- [ ] Add deployment approval gate in GitHub Actions
- [ ] Link to on-call rotation for production deploys
