# PAYLOAD402 Architecture

PAYLOAD402 is designed as a minimal middleware layer that sits in front of API endpoints.

## Components

- Client
- API Server
- PAYLOAD402 Middleware
- Solana RPC

## Flow

1. Client sends request
2. Middleware computes payload cost
3. Server responds with HTTP 402 if unpaid
4. Client submits on-chain payment
5. Middleware verifies transaction
6. Request is executed

## Design principles

- No database
- Stateless verification
- Explicit payment flow
- Minimal assumptions
