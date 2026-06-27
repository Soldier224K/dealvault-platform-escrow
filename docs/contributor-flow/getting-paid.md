# Getting Paid

## Overview

This document explains how contributors receive USDC payments after their work is approved on DealVault.

## Payment Prerequisites

Before receiving a payout, the contributor must:
1. Have completed KYC verification (status: `approved`)
2. Have a verified Stellar wallet linked to their account
3. Have their submitted work approved by the maintainer

## Payment Flow

1. Maintainer clicks "Approve" on the submission
2. Backend calls the Soroban vault contract `release_funds` function
3. The vault contract transfers USDC from escrow to the contributor's Stellar public key
4. Transaction is recorded on the Stellar network
5. Contributor receives a notification with the transaction hash
6. Earnings appear in the contributor's payment history

## Fee Deduction

A platform fee is deducted from the gross bounty amount before the contributor receives payment. See [fee-structure.md](./fee-structure.md) for details.

## Payment Timeline

Payments are settled on the Stellar network in seconds. There is no manual processing delay once the maintainer approves.

## Related Files

- [`backend/src/services/payoutService.ts`](../backend/src/services/payoutService.ts)
- [escrow-system.md](./escrow-system.md)
- [usdc-payments.md](./usdc-payments.md)
- [wallet-connection.md](./wallet-connection.md)
- [fee-structure.md](./fee-structure.md)
- [kyc-verification.md](./kyc-verification.md)

## TODO

- [ ] Document payment history UI
- [ ] Add tax documentation / reporting notes
- [ ] Document failed transaction handling and retries
