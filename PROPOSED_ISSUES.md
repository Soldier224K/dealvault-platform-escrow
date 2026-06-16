# DealVault — Engineering Backlog (Proposed Issues)

> A deep audit of the DealVault platform turned into actionable, serious issues — ready to
> file on GitHub. Each issue follows the format: **Description → Expected Behavior → Tasks**
> (with test tasks). Grouped by area; prefixed IDs are for cross-referencing, not GitHub numbers.
>
> **This is a living backlog.** The 37 issues below are the current, ready-to-pick set; more are
> added every sprint cycle as the platform evolves (deeper contract test cases, per-endpoint
> coverage, new features, audits). The list is intentionally open-ended, not a fixed cap.
>
> **Project state today (honest snapshot):** the Soroban escrow contract is the only real
> fund-handling code and has **no tests**; the backend is a parallel DB state machine with
> **no chain verification**; the frontend escrow flow was simulated and is now partly wired to
> the real backend (repo submission → admin approval → issue publishing → contributor apply/withdraw,
> with email). The biggest gaps are: contract test coverage + safety, the off-chain↔on-chain gap,
> and missing automated tests for the newest backend/frontend flows.

---

## A. Smart Contract — Soroban Escrow (`contracts/escrow/src/lib.rs`)

### [SC-1] `EscrowContract` has no test module — CI proves compilation only
**Labels:** `smart-contract` `testing` `critical`

**Description**
`contracts/escrow/src/lib.rs` contains the only real fund-handling code (`fund_escrow`,
`release_funds`, `refund_maintainer`) but ships with **zero tests**. The CI `contract-test`
job only proves the contract compiles. Untested money code must not reach testnet.

**Expected Behavior**
A `#[cfg(test)] mod test` exercises every entry point and every guard against a mock token
and `Env`, and `cargo test` runs in CI.

**Tasks**
- [ ] Add `soroban-sdk` `testutils` dev-dependency and a `mod test`.
- [ ] Test happy path: `fund_escrow` → `release_funds` splits the payout and platform fee correctly.
- [ ] Test happy path: `fund_escrow` → `refund_maintainer` returns 100% to maintainer.
- [ ] Test guard: `release_funds` twice → second call panics `already_settled`.
- [ ] Test guard: `refund_maintainer` after `release_funds` → panics `already_settled`.
- [ ] Test guard: non-stored admin calling `refund_maintainer` → panics `not_admin`.
- [ ] Test guard: `amount <= 0` → panics `amount_zero`; `contributor == maintainer` → `same_party`.
- [ ] Wire `cargo test` into `.github/workflows/test.yml`.

### [SC-2] Persistent storage TTL is never extended — long-lived deals can become unreadable (funds strandable)
**Labels:** `smart-contract` `critical` `bug`

**Description**
Deal data is stored in **persistent** storage under typed `DataKey` entries, but the TTL is
never extended on read/write. A deal that stays open past the storage TTL can expire, making
the entry unreadable and the escrowed USDC permanently stranded.

**Expected Behavior**
On every access to a deal's persistent entries, the contract extends their TTL so an active
escrow can never expire while funds are locked.

**Tasks**
- [ ] Call `env.storage().persistent().extend_ttl(&key, threshold, extend_to)` on read/write in all three entry points.
- [ ] Choose threshold/extend_to constants appropriate for Stellar testnet/mainnet ledgers.
- [ ] Add a test simulating ledger advancement that asserts the deal is still readable after TTL bump.

### [SC-3] `fund_escrow` does not reject an already-funded `deal_id` — re-funding strands prior funds
**Labels:** `smart-contract` `critical` `bug`

**Description**
`fund_escrow` writes deal data without checking whether `DataKey::State(deal_id)` already
exists/`Active`. Calling it twice for the same `deal_id` transfers USDC a second time and
overwrites the stored `(contributor, amount, token)`. `release_funds` then only pays out the
latest `amount`, leaving the earlier deposit stuck in the contract with no way to release it.

**Expected Behavior**
`fund_escrow` rejects (`panic!("deal_exists")`) if a deal with the same `deal_id` already
exists in any non-terminal state.

**Tasks**
- [ ] Guard at the top of `fund_escrow`: if `DataKey::State(deal_id)` exists, panic `deal_exists`.
- [ ] Test: double `fund_escrow` with the same `deal_id` → second call panics.
- [ ] Test: reusing a `deal_id` after settlement is either allowed-by-design or rejected (decide + document).

### [SC-4] No on-chain getter to read deal state — off-chain cannot verify escrow
**Labels:** `smart-contract` `enhancement` `integration`

**Description**
There is no view function to read a deal's `(contributor, amount, token)`, `DealState`, admin,
or platform wallet. Off-chain services therefore cannot verify on-chain reality (see BE-1).

**Expected Behavior**
Read-only entry points return deal info and state for a given `deal_id` without mutating storage.

**Tasks**
- [ ] Add `get_deal(env, deal_id) -> Option<(Address, i128, Address)>`.
- [ ] Add `get_state(env, deal_id) -> Option<DealState>`.
- [ ] Tests for both, including the not-found case.

### [SC-5] `deal_id` length/format is unvalidated — long IDs panic opaquely
**Labels:** `smart-contract` `bug` `dx`

**Description**
`deal_id: Symbol` has a ≤32-char limit. Oversized IDs panic deep in the SDK with an opaque
error, and there is no documented ID scheme shared with the backend.

**Expected Behavior**
A documented, validated `deal_id` scheme (≤32 chars) shared between contract and backend, with
a clear error on violation.

**Tasks**
- [ ] Document the `deal_id` derivation (e.g. short hash of Mongo `Deal._id`).
- [ ] Add a backend helper that produces a valid `deal_id` and a test for the 32-char bound.

### [SC-7] Verify the deployed testnet escrow end-to-end with a real USDC SAC
**Labels:** `smart-contract` `testing` `integration`

**Description**
The escrow is now live on Stellar testnet
(`CBVQACXFIUK5TMUY3JY7JSECQX7AI7DRGOIMVQPWJ2CGK2SZ2RPLXFFL`). We need a scripted end-to-end
proof against the deployed contract using a real USDC Stellar Asset Contract on testnet.

**Expected Behavior**
A repeatable script funds a deal, releases it, and (separately) refunds it on the live testnet
contract, asserting balances at each step.

**Tasks**
- [ ] Issue/locate a testnet USDC SAC and fund maintainer/contributor/admin test accounts.
- [ ] Script `fund_escrow` → assert contract balance; `release_funds` → assert payout + fee balances.
- [ ] Script a second deal `fund_escrow` → `refund_maintainer` → assert full refund.
- [ ] Record the resulting tx hashes in `docs/SMART_CONTRACTS.md`.

### [SC-6] No testnet deploy + initialization script
**Labels:** `smart-contract` `devops`

**Description**
There is no reproducible script to build, deploy, and record the contract ID + USDC token
address on Stellar testnet. Deployment is currently manual/undocumented.

**Expected Behavior**
A scripted, documented deploy that outputs the contract ID and is referenced by backend/frontend config.

**Tasks**
- [ ] Add `contracts/escrow/scripts/deploy-testnet.sh` using `stellar contract build` + `deploy`.
- [ ] Record contract ID + testnet USDC SAC address in `.env.example` and `docs/SMART_CONTRACTS.md`.
- [ ] Document the funding/auth prerequisites for each role.

---

## B. Backend — Off-chain ↔ On-chain Integration (`backend/`)

### [BE-1] Deal status is a self-attested DB enum with no chain verification
**Labels:** `backend` `critical` `integration`

**Description**
`Deal.status` (`FUNDED`/`RELEASED`/`REFUNDED`) is a pure Mongoose enum. `escrowAddress` and
`transactionHash` exist on the schema but are **never written**, and nothing verifies on-chain
state. A maintainer can mark a deal `FUNDED` without any USDC being locked.

**Expected Behavior**
A status transition that claims an on-chain action must be backed by a verified Stellar
transaction (tx hash recorded, event confirmed) before the DB reflects it.

**Tasks**
- [ ] Add a `stellar` service that submits/verifies a transaction by hash via Horizon/RPC.
- [ ] On `FUNDED`, require + persist `transactionHash` and verify the `Funded` event (SC-4 getter or event ingest).
- [ ] Reject the transition if verification fails.
- [ ] Integration test with a mocked Horizon response (success + failure).

### [BE-2] No transaction-building endpoint for non-custodial signing
**Labels:** `backend` `integration` `enhancement`

**Description**
The chosen model is non-custodial (maintainer signs `fund_escrow` in their own wallet), but the
backend exposes no endpoint to build the unsigned Soroban invocation the frontend needs.

**Expected Behavior**
Backend returns an unsigned transaction XDR for `fund_escrow`/`release_funds`/`refund_maintainer`
given a deal; the frontend signs and submits.

**Tasks**
- [ ] Add `POST /api/deals/:id/escrow/build` returning unsigned XDR per action.
- [ ] Validate caller role/ownership before building.
- [ ] Tests for build + authorization.

### [BE-3] `RepoSubmission` create endpoint has no express-validator chain
**Labels:** `backend` `validation` `security`

**Description**
`POST /api/repo-submissions` validates only ad hoc in the controller. There is no
`express-validator` chain like the rest of the API, so malformed/oversized payloads aren't
consistently rejected/sanitized.

**Expected Behavior**
A validator chain enforces repo format (`owner/repo`), string lengths, enum `fundingType`, numeric
`escrowBudget >= 0`, and email format, consistent with `validators/index.js`.

**Tasks**
- [ ] Add `repoSubmissionValidator` to `backend/validators/index.js`.
- [ ] Wire it into the route; return 422 with field errors.
- [ ] Tests for valid + each invalid field.

### [BE-4] Issue import silently caps at 300 issues and ignores closed-issue drift
**Labels:** `backend` `bug` `data-integrity`

**Description**
`githubBot.listRepoIssues` fetches at most 3 pages (300 issues) with no signal when a repo has
more, and approval upserts open issues but never marks platform issues whose GitHub counterpart
was closed/deleted. Published data drifts from GitHub.

**Expected Behavior**
Import covers all open issues (or logs exactly how many were dropped) and reconciles issues that
are no longer open on GitHub.

**Tasks**
- [ ] Paginate until exhausted, or log the dropped count explicitly (no silent truncation).
- [ ] On (re-)approval, mark platform issues `closed` when absent from the GitHub open set.
- [ ] Tests with a mocked GitHub response spanning multiple pages + a closed issue.

### [BE-5] GitHub issue fetch uses the 60/hr unauthenticated limit with no backoff
**Labels:** `backend` `reliability`

**Description**
Approval-time issue import hits GitHub's public API at 60 req/hr unauthenticated. There is no
rate-limit handling or backoff; a few approvals can exhaust the quota and 403.

**Expected Behavior**
Requests use `GITHUB_TOKEN` when present, detect `403`/`X-RateLimit-Remaining`, and back off
with a clear error surfaced to the admin.

**Tasks**
- [ ] Read rate-limit headers; retry with backoff on 403 secondary limits.
- [ ] Document `GITHUB_TOKEN` in `.env.example` (done) and surface a clear admin-facing message.
- [ ] Test the 403 path returns a 502 with a useful message.

### [BE-6] No tests for `issues`, `repo-submissions`, or `email`
**Labels:** `backend` `testing` `high-priority`

**Description**
The newest, highest-traffic flows have no Jest coverage: issue listing/detail, repo submission +
admin approval (issue import), application apply/withdraw, and the email service.

**Expected Behavior**
Integration tests cover the full content pipeline and the email service (with a mocked transport).

**Tasks**
- [ ] `repoSubmissions.test.js`: submit → admin approve (mock GitHub) → issues created; reject path; non-admin 403.
- [ ] `issues.test.js`: list + `by-id` + not-found.
- [ ] `applications.test.js` additions: apply → duplicate 409 → withdraw → re-apply; withdraw-not-owner 403.
- [ ] `email.test.js`: `applicationSubmittedEmail` snapshot + `sendMail` no-op when SMTP unset (mock nodemailer).

### [BE-7] Maintainer authorization is keyed off a GitHub username string, not a real relation
**Labels:** `backend` `security` `tech-debt`

**Description**
Confirm/reject application and `updateFunding` authorize by matching `req.user.githubUsername`
against `Issue.addedBy` (a username string from the webhook). This is only as trustworthy as the
labeler and has no real `Repository → owner (User)` relation.

**Expected Behavior**
A `Repository` model owns issues and references an owner `User._id`; authorization keys off that.

**Tasks**
- [ ] Add a `Repository` model (`fullName`, `owner: User`, link to `RepoSubmission`).
- [ ] Set `owner` at approval time; migrate authz checks off `addedBy`.
- [ ] Tests for owner vs non-owner vs admin.

### [BE-8] `GET /api/issues` `limit` is unbounded — pagination DoS vector
**Labels:** `backend` `security` `performance`

**Description**
`getIssues` parses `limit` from the query with no upper clamp, so `?limit=1000000` forces a huge
query/response.

**Expected Behavior**
`limit` is clamped (e.g. 1–100) with a sane default.

**Tasks**
- [ ] Clamp `limit` and `page`; document defaults.
- [ ] Test that an oversized `limit` is clamped.

### [BE-9] Replace deprecated `xss-clean`
**Labels:** `backend` `security` `dependencies`

**Description**
`xss-clean` is unmaintained and wired via an Express-5 shim in `middleware/sanitize.js`.

**Expected Behavior**
Input sanitization uses a maintained library (`xss`, or DOMPurify-based) with equivalent coverage.

**Tasks**
- [ ] Swap `xss-clean` for a maintained sanitizer.
- [ ] Keep the Express-5-safe wrapper; add a test that a script payload is neutralized.

### [BE-10] Duplicate Mongoose indexes on `User` (`email`, `walletAddress`) emit warnings
**Labels:** `backend` `bug` `cleanup`

**Description**
The server logs `Duplicate schema index on {"email":1}` and `{"walletAddress":1}` because the
fields declare both `index/unique: true` and an explicit `schema.index(...)`.

**Expected Behavior**
Each index is declared once; no startup warnings.

**Tasks**
- [ ] Remove the redundant `schema.index()` (or the inline flag) for `email` and `walletAddress`.
- [ ] Confirm uniqueness still enforced via a test.

### [BE-11] Per-route rate limiting is missing on write endpoints
**Labels:** `backend` `security`

**Description**
Auth routes have dedicated limiters, but `POST /api/applications`, `POST /api/repo-submissions`,
and the admin approve/reject routes rely only on the global limiter.

**Expected Behavior**
Sensible per-route limits prevent application/submission spam.

**Tasks**
- [ ] Add limiters for application submit and repo submission.
- [ ] Tests asserting the limiter triggers.

---

## C. Frontend (`frontend/src/`)

### [FE-1] CI `tsc --noEmit` is red — `profile/page.tsx` has type errors
**Labels:** `frontend` `bug` `ci` `high-priority`

**Description**
`frontend/src/app/profile/page.tsx` references `loginWithToken` (not exported by `AuthContext`)
and `user.discordUsername` (not on `AuthUser`). `npx tsc --noEmit` — which the frontend CI job
runs — fails on these.

**Expected Behavior**
The frontend type-checks cleanly; CI is green.

**Tasks**
- [ ] Add `discordUsername`/`discordId` to `AuthUser` (and `/auth/me` payload) or remove the references.
- [ ] Fix the `loginWithToken` reference to the actual context API.
- [ ] Confirm `npx tsc --noEmit` passes.

### [FE-2] Broken `/auth/role` flow — onboarding & dashboard call a removed endpoint (404)
**Labels:** `frontend` `bug` `auth`

**Description**
`PATCH /api/auth/role` was removed (it allowed self-service privilege escalation), but
`onboarding/page.tsx` and `dashboard/page.tsx` still call it, so role selection 404s and never persists.

**Expected Behavior**
Role selection either persists via a safe endpoint or the dead UI is removed; no 404s.

**Tasks**
- [ ] Remove the dead calls, or wire onboarding to a safe (non-escalating) role endpoint.
- [ ] Add an admin-only role-management endpoint + UI (see SEC-2).

### [FE-3] Cookie-based auth doesn't work cross-origin in local dev
**Labels:** `frontend` `dx` `auth`

**Description**
The JWT is an httpOnly cookie. With frontend `:3000` and API `:5001` over plain HTTP, the cookie
isn't sent on XHR, so authenticated calls (admin panel, apply) fail locally unless a Bearer token
is present.

**Expected Behavior**
Local dev works same-origin so the cookie rides along.

**Tasks**
- [ ] Add `rewrites()` in `next.config` proxying `/api/*` → `http://localhost:5001/api/*`.
- [ ] Point `NEXT_PUBLIC_API_URL` at the same-origin `/api` path in dev.
- [ ] Document in README.

### [FE-4] Wallet kit only picks an address — no transaction signing
**Labels:** `frontend` `integration` `enhancement`

**Description**
`utils/stellarWallet.ts` opens the wallet modal and returns an address but cannot sign. The
non-custodial self-funded flow needs to build + sign + submit a Soroban `fund_escrow` invocation.

**Expected Behavior**
A signing path builds the tx (BE-2), signs via the wallet kit, submits, and surfaces the tx hash.

**Tasks**
- [ ] Add `@stellar/stellar-sdk`; build the invocation from backend XDR.
- [ ] Sign with the wallet kit and submit; return tx hash to the backend (BE-1).
- [ ] Handle rejection/timeout states in the UI.

### [FE-5] No frontend test suite — only type-check + build
**Labels:** `frontend` `testing`

**Description**
The frontend has no unit/component/e2e tests; regressions in the apply/withdraw/admin flows go uncaught.

**Expected Behavior**
Component tests for the key flows and at least one e2e happy-path.

**Tasks**
- [ ] Add Jest + React Testing Library; test the Explore list, apply form validation, withdraw.
- [ ] Add a Playwright e2e: maintainer submit → admin approve → contributor apply.
- [ ] Wire both into CI.

### [FE-6] Remove dead dependency `@supabase/supabase-js`
**Labels:** `frontend` `cleanup` `dependencies`

**Description**
`@supabase/supabase-js` is a dependency but unused anywhere in the app.

**Expected Behavior**
Unused dependencies are removed; bundle/install is leaner.

**Tasks**
- [ ] Confirm zero imports and remove from `package.json` + lockfile.

### [FE-7] Issue descriptions render as plain text — GitHub Markdown is not rendered
**Labels:** `frontend` `enhancement` `ux`

**Description**
Imported issue bodies are GitHub Markdown but are shown as raw `whitespace-pre-wrap` text, so
headings, lists, code blocks, and links don't render.

**Expected Behavior**
Issue bodies render sanitized Markdown.

**Tasks**
- [ ] Add a Markdown renderer (e.g. `react-markdown` + `rehype-sanitize`).
- [ ] Render on the issue detail page; guard against XSS.

### [FE-8] Accessibility pass on interactive components
**Labels:** `frontend` `accessibility`

**Description**
Buttons-as-divs (clickable cards), missing focus states/aria labels, and unchecked color contrast
hurt keyboard and screen-reader users.

**Expected Behavior**
Interactive elements are keyboard-navigable, labelled, and meet WCAG AA contrast.

**Tasks**
- [ ] Make the clickable issue card keyboard-accessible (role/button or `<a>`).
- [ ] Add focus rings + aria labels to icon-only buttons.
- [ ] Run axe and fix violations.

---

## D. Security

### [SEC-1] No CSRF protection for cookie-based, state-changing requests
**Labels:** `security` `backend` `high-priority`

**Description**
Auth is a cookie (`SameSite` notwithstanding) but state-changing routes (apply, submit, approve,
withdraw) have no CSRF token, so a cross-site form could ride the cookie.

**Expected Behavior**
State-changing routes require a CSRF token (or strict `SameSite=Strict` + origin checks) for cookie auth.

**Tasks**
- [ ] Add CSRF protection (double-submit token or `SameSite=Strict` + `Origin`/`Referer` check).
- [ ] Tests for rejected cross-origin writes.

### [SEC-2] Admin role can only be granted via a CLI script — build admin user management
**Labels:** `security` `backend` `frontend`

**Description**
The only path to `admin` is `backend/scripts/makeAdmin.js` run by hand against the DB. There is no
admin-only, audited endpoint/UI to manage roles.

**Expected Behavior**
An admin-only endpoint + minimal UI changes roles with authorization + audit logging (no self-escalation).

**Tasks**
- [ ] `PATCH /api/admin/users/:id/role` restricted to admins, with audit log.
- [ ] Minimal admin UI to grant/revoke.
- [ ] Tests: admin can, non-admin cannot, self-escalation blocked.

### [SEC-3] Production cookie + CORS hardening checklist
**Labels:** `security` `devops`

**Description**
Cross-site cookies need `SameSite=None; Secure` over HTTPS in prod; CORS origins are dev-oriented.
There is no documented prod config and no test that the cookie flags/headers are correct.

**Expected Behavior**
Documented, environment-driven cookie + CORS config with prod values verified.

**Tasks**
- [ ] Drive cookie `SameSite`/`Secure` and CORS origins from env per environment.
- [ ] Document prod values; add a smoke test asserting the flags.

---

## E. Testing / QA (end-to-end test cases)

### [QA-1] E2E: full content pipeline (maintainer → admin → contributor)
**Labels:** `testing` `e2e`

**Description**
There is no automated proof that submit → approve → publish → apply → withdraw works end-to-end.

**Expected Behavior**
A single e2e test drives the whole flow against a test DB + mocked GitHub.

**Tasks**
- [ ] Playwright spec covering all five steps with assertions at each.
- [ ] Run in CI against a seeded test database.

### [QA-2] Contract settlement test matrix
**Labels:** `testing` `smart-contract`

**Description**
The escrow's safety guards (settle-once, admin-only refund, input validation) are unverified (see SC-1).

**Expected Behavior**
A table-driven test matrix covers every guard and the happy paths.

**Tasks**
- [ ] Enumerate cases: fund/release/refund happy paths + every panic guard.
- [ ] Assert exact fee/payout math for representative amounts (incl. rounding at small values).

### [QA-3] Email delivery verification
**Labels:** `testing` `backend`

**Description**
The application-confirmation email has no test and no preview/verification path.

**Expected Behavior**
Tests assert the template renders and `sendMail` behaves with/without SMTP configured.

**Tasks**
- [ ] Snapshot-test `applicationSubmittedEmail` HTML/text.
- [ ] Mock nodemailer; assert no-op + logged warning when SMTP unset.

---

## F. DevOps / Infra

### [DV-1] Docker compose env loading is broken; no MongoDB service
**Labels:** `devops` `bug`

**Description**
`docker/docker-compose.yml` has no `env_file:` key (root `.env` isn't auto-read from `docker/`) and
defines no MongoDB container, so `docker compose up` doesn't yield a working stack.

**Expected Behavior**
`docker compose up --build` brings up a working backend + frontend + MongoDB with env loaded.

**Tasks**
- [ ] Add `env_file:` (or explicit `environment:`) to services.
- [ ] Add a `mongo` service + volume; point `MONGODB_URI` at it.
- [ ] Document the one-command local stack.

### [DV-2] Remove the orphaned, non-compiling Solana program
**Labels:** `devops` `cleanup`

**Description**
`contracts/solana/` is a native Solana program that does not compile and is unused by anything
(backend, frontend, CI, Docker). It only causes confusion alongside the live Soroban contract.

**Expected Behavior**
The repo has exactly one contract (`contracts/escrow/`).

**Tasks**
- [ ] `git rm -r contracts/solana` in a dedicated commit.
- [ ] Remove any stray references in docs.

### [DV-3] CI: run contract tests, not just compilation
**Labels:** `devops` `testing` `smart-contract`

**Description**
The `contract-test` job only builds the contract. Once SC-1 lands, CI should run `cargo test`.

**Expected Behavior**
CI fails if any contract test fails.

**Tasks**
- [ ] Update the workflow to `cargo test` in `contracts/escrow`.
- [ ] Cache the Rust toolchain/target for speed.

### [DV-4] Finalize docs — resolve `<!-- TODO: verify -->` markers
**Labels:** `documentation`

**Description**
`docs/` was rewritten for the Soroban + Next.js stack but carries unresolved `TODO: verify` markers;
source of truth is still the code.

**Expected Behavior**
Docs match the code; no unresolved verify markers.

**Tasks**
- [ ] Verify each marked section against the code and update.
- [ ] Document the new repo-submission/admin/apply flows + the email setup.

---

### [DV-5] CI: deploy the contract to testnet on tagged release
**Labels:** `devops` `smart-contract`

**Description**
The contract is deployed manually. A tagged release should build and deploy to testnet
automatically and record the resulting contract ID, so deployments are reproducible and audited.

**Expected Behavior**
Pushing a `contract-vX.Y.Z` tag builds the wasm and deploys to testnet via CI, publishing the
contract ID + tx hash as a release artifact.

**Tasks**
- [ ] Add a workflow triggered on `contract-v*` tags that runs `stellar contract build` + `deploy`.
- [ ] Store the deployer secret as a GitHub Actions secret (never in the repo).
- [ ] Append the new contract ID/tx to `docs/SMART_CONTRACTS.md` automatically.

---

### Suggested labels & priority legend
- **critical**: blocks safe production / can lose funds (SC-1, SC-2, SC-3, BE-1).
- **high-priority**: breaks CI or a core flow (FE-1, FE-2, BE-6, SEC-1).
- Areas: `smart-contract` · `backend` · `frontend` · `security` · `testing` · `devops` · `documentation`.
