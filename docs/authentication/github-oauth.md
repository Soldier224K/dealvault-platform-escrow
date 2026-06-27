# GitHub OAuth

## Overview

DealVault uses GitHub OAuth 2.0 to authenticate users. This eliminates the need for a traditional username/password system and leverages existing GitHub identities for maintainers and contributors.

## OAuth App Configuration

A GitHub OAuth App must be created in your GitHub organization settings with the following:
- **Homepage URL**: `https://yourdomain.com`
- **Authorization callback URL**: `https://yourdomain.com/api/v1/auth/github/callback`

## Environment Variables Required

```
GITHUB_CLIENT_ID=your_client_id
GITHUB_CLIENT_SECRET=your_client_secret
```

## OAuth Flow

```
User clicks "Login with GitHub"
  → GET /api/v1/auth/github
    → Redirects to: https://github.com/login/oauth/authorize?client_id=...&scope=read:user,user:email
      → User authorizes
        → GitHub redirects to: /api/v1/auth/github/callback?code=xxx
          → Backend exchanges code for access_token
            → Backend fetches GitHub user profile + emails
              → Upsert user in DB
                → Issue JWT → redirect to frontend
```

## Scopes Requested

| Scope | Reason |
|---|---|
| `read:user` | Access GitHub username and avatar |
| `user:email` | Access user's primary email address |

## Related Files

- [`backend/src/routes/auth.ts`](../backend/src/routes/auth.ts)
- [`backend/src/services/githubService.ts`](../backend/src/services/githubService.ts)
- [auth.md](./auth.md)
- [jwt-tokens.md](./jwt-tokens.md)

## TODO

- [ ] Document GitHub App vs OAuth App distinction for the bot vs auth
- [ ] Add error handling for denied authorization
- [ ] Document how email privacy settings on GitHub are handled
