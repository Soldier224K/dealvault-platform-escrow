# Data Models

## Overview

This document describes the core data models (TypeScript types/Prisma models) used in the DealVault backend and how they map to the database schema.

## User Model

```typescript
interface User {
  id: string;
  githubId: number;
  username: string;
  email: string;
  avatarUrl: string;
  role: 'contributor' | 'maintainer' | 'admin';
  kycStatus: 'not_started' | 'pending' | 'approved' | 'rejected';
  stellarPublicKey?: string;
  reputationScore: number;
  createdAt: Date;
}
```

## Repository Model

```typescript
interface Repository {
  id: string;
  githubUrl: string;
  name: string;
  description?: string;
  ownerId: string;
  status: 'pending' | 'approved' | 'rejected';
  language?: string;
  createdAt: Date;
}
```

## Issue Model

```typescript
interface Issue {
  id: string;
  githubIssueId: number;
  repositoryId: string;
  campaignId?: string;
  title: string;
  description: string;
  bountyAmount: number;
  complexity: 'easy' | 'medium' | 'hard';
  status: 'funded' | 'assigned' | 'in_review' | 'completed' | 'cancelled' | 'disputed';
  assigneeId?: string;
  createdAt: Date;
}
```

## Application Model

```typescript
interface Application {
  id: string;
  issueId: string;
  applicantId: string;
  coverMessage: string;
  estimatedDays: number;
  status: 'pending' | 'selected' | 'rejected' | 'withdrawn';
  createdAt: Date;
}
```

## Related Files

- [`backend/prisma/schema.prisma`](../backend/prisma/schema.prisma)
- [database-schema.md](./database-schema.md)

## TODO

- [ ] Add Campaign, Dispute, Review, and Transaction model docs
- [ ] Document model relationships/joins
- [ ] Add validation rules per model
