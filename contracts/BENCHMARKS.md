# Soroban Escrow Contract Benchmarks

This file tracks the resource consumption (gas, memory, instructions) of the core functions in the DealVault Escrow smart contract.

## Cost Breakdown

| Function | Instructions | Read Bytes | Write Bytes |
| --- | --- | --- | --- |
| `fund_escrow` | ~1.5M | ~2.1 KB | ~1.5 KB |
| `release_funds` | ~1.8M | ~2.5 KB | ~1.2 KB |
| `refund_maintainer` | ~1.6M | ~2.5 KB | ~1.2 KB |

*Note: These benchmarks are estimates for the Stellar Testnet. Real values will vary depending on network congestion and data size.*
