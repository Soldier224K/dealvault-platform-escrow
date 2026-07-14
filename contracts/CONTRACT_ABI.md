# Escrow Contract ABI Reference

The DealVault Escrow smart contract exposes three main functions to handle the lifecycle of a bounty or freelance contract.

## Functions

### `fund_escrow`
Locks USDC into the contract to guarantee payment.
- **`deal_id`** (`Symbol`): Unique identifier for the deal.
- **`maintainer`** (`Address`): The party funding the escrow. Must sign the invocation.
- **`contributor`** (`Address`): The party who will receive the funds upon completion.
- **`usdc_token`** (`Address`): Address of the USDC token contract.
- **`amount`** (`i128`): Amount of USDC to lock. Must be > 0.
- **`platform_wallet`** (`Address`): Wallet to receive the platform fee.
- **`admin`** (`Address`): Address authorized to refund the maintainer in case of a dispute.

### `release_funds`
Releases funds to the contributor, taking a 2% platform fee.
- **`deal_id`** (`Symbol`): The ID of the deal to release.
- **`maintainer`** (`Address`): The party approving the release. Must sign the invocation.

### `refund_maintainer`
Refunds the locked funds back to the maintainer. Can only be invoked by the designated `admin`.
- **`deal_id`** (`Symbol`): The ID of the deal to refund.
- **`admin`** (`Address`): The dispute resolution admin. Must sign the invocation.
- **`maintainer`** (`Address`): The maintainer receiving the refund.

## State Management
The contract prevents double-spending by tracking the `DealState` (Active, Released, Refunded) on-chain.
