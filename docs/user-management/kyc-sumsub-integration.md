# KYC — Sumsub Integration

## Overview

This document covers the technical integration with the Sumsub KYC platform, including applicant creation, access token generation, webhook handling, and status synchronization.

## Sumsub API

Base URL: `https://api.sumsub.com`

Authentication: HMAC-SHA256 signed requests using `SUMSUB_APP_TOKEN` and `SUMSUB_SECRET_KEY`.

## Key Operations

### 1. Create Applicant

```
POST /resources/applicants?levelName=basic-kyc-level
```

Creates a new KYC applicant in Sumsub linked to the DealVault user ID.

### 2. Generate Access Token

```
POST /resources/accessTokens?userId={userId}&levelName=basic-kyc-level
```

Returns a short-lived token used to initialize the Sumsub SDK widget in the frontend.

### 3. Get Applicant Status

```
GET /resources/applicants/{applicantId}/status
```

Returns the current review status of an applicant.

## Webhook Events

Sumsub sends POST webhooks to `/api/v1/kyc/webhook` for status changes.

| Event Type | Description |
|---|---|
| `applicantReviewed` | Review completed (approved or rejected) |
| `applicantPending` | Review started |

## Webhook Validation

Webhooks are validated using the `SUMSUB_WEBHOOK_SECRET` by verifying the `x-payload-digest` header.

## Related Files

- [`backend/src/services/kycService.ts`](../backend/src/services/kycService.ts)
- [`backend/src/routes/kyc.ts`](../backend/src/routes/kyc.ts)
- [kyc-verification.md](./kyc-verification.md)

## TODO

- [ ] Document full webhook payload schema
- [ ] Document retry logic for webhook failures
- [ ] Add Sumsub sandbox vs production configuration notes
