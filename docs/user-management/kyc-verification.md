# KYC Verification

## Overview

DealVault requires KYC (Know Your Customer) identity verification before a contributor can receive USDC payments. This ensures regulatory compliance and prevents fraud. KYC is powered by the Sumsub platform.

## KYC States

| State | Description |
|---|---|
| `not_started` | User has not initiated KYC |
| `pending` | User has submitted documents; awaiting review |
| `approved` | KYC passed; user can receive payments |
| `rejected` | KYC failed; user cannot receive payments |

## KYC Trigger Points

- KYC is required when a contributor attempts to link a wallet for the first time
- KYC status is checked before releasing any USDC payment

## KYC Flow

1. User navigates to their profile and initiates KYC
2. Backend generates a Sumsub applicant and access token
3. Frontend renders the Sumsub SDK iframe/widget
4. User submits identity documents through the widget
5. Sumsub reviews documents (automated + manual)
6. Sumsub sends a webhook to the backend with the result
7. Backend updates `kycStatus` on the user record

## Related Files

- [`backend/src/services/kycService.ts`](../backend/src/services/kycService.ts)
- [`backend/src/routes/kyc.ts`](../backend/src/routes/kyc.ts)
- [kyc-sumsub-integration.md](./kyc-sumsub-integration.md)
- [users.md](./users.md)

## TODO

- [ ] Document appeal/resubmission flow
- [ ] Add supported document types
- [ ] Document manual admin KYC override
