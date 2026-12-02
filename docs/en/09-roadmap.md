[Español](../09-plan.md)

# Implementation roadmap

## Verifiable baseline · November 29, 2026

| Milestone | State | Available evidence | Required for closure |
|---|---|---|---|
| **M0** | usable contract, open questions | six Allium specs, three ADRs, and privacy contract | resolve target compatibility and turn remaining questions into decisions or tests |
| **M1** | closed and surpassed | production and staging active; hibernatable link; two-installation isolation; 64 relay tests | preserve the journey as a regression test |
| **M2** | partial in production | per-client bearer, scopes, revocation, POST and DELETE, Desktop connector, and real reads with two ephemeral installations | real GET/SSE and fragmentation; another person's persistent installation; Inspector, Hermes, and final-client matrix |
| **M3** | partial in tests | remote-to-local credential mapping, conservative classification, uncertain outcome, and no retry for delivered writes | end-to-end writes with network cuts, revision/diff, and verified attribution on a persistent installation |
| **M4** | journey implemented and locally proven; deployment pending | universal `/mcp`, discovery, PKCE, Vera Desktop consent through `vera://`, refresh, logical revocation, and installation isolation | production KV, deployment, real ChatGPT and Claude tests, audit, and beta |

“Partial” means that bounded code or evidence exists; it does not declare a
milestone generally available. The test count fixes this baseline and must be
updated together with the real `npm test` result.

## M0 — specification

- resolve the brief's questions;
- write and validate the five original Allium specs;
- turn invariants into test obligations;
- define target MCP compatibility.

Output: specs without errors and explicit open decisions.

## M1 — walking skeleton without real data

- Worker, SQLite Durable Object, and hibernatable WebSocket;
- test connector, not integrated into Vera;
- `/health`, link, and correlated request/response;
- staging on `workers.dev`;
- two-installation tests preventing crossover.

Output: authenticated end-to-end echo, not production MCP.

## M2 — read-only MCP

- Streamable HTTP;
- pilot bearer, scopes, and revocation;
- Desktop connector to local MCP—the first real catalog journey and local
  `vera_buscar` proof; startup, shutdown, and reconnection supervisor integrated
  into the app's effective lifecycle;
- Desktop UI to authorize, copy, list, and revoke remote clients;
- durable, revocable manual bearer for clients without automatic refresh;
- offline, timeout, limit, and streaming errors;
- MCP Inspector + Hermes.

Output: real reads with a separate Vera identity and no content in logs.

## M3 — governed writes

- remote-to-local credential mapping;
- `originId`, uncertain outcome, and no retry;
- diff/revision according to Vera policies;
- network-cut tests at every boundary.

Output: attributed, revocable, idempotent writes.

## M4 — OAuth and external beta

- OAuth 2.1 through `@cloudflare/workers-oauth-provider`, with PKCE, MCP
  discovery, per-installation audience, expiration, and refresh;
- consent requested in the browser and resolved in Vera Desktop, without a
  MediaFranca account;
- “Connect an AI” interface;
- Workers Paid, domain, and filtered observability;
- security, privacy, and isolation audit;
- runbooks and rollback.

Output: limited beta with real participants.

The first M4 slice requests read and write because the publishable librarian
practice includes both; local Vera retains final authority and may grant less.
The universal entry point never selects an installation by mutable label or
turns OAuth identity into authority over the corpus.

## M5 — optional federated notifications

- wait for Acrux's direct `personal Vera → HTTPS → collective Vera` proof;
- carry only a notification, cursor, or canonical-contribution reference;
- keep content, revision, conflict, and editorial decision in the Veras;
- define retention and encryption before admitting any temporary queue.

Output: a Vera behind NAT discovers pending work without turning Conecta into
memory, collective authority, or contribution storage.

M5 does not block M2–M4 and does not begin until the direct HTTPS journey is
observable, reversible, and sufficient on its own.

## Definition of done per change

- behavior covered by Allium and tests;
- no expansion of persisted data without a privacy decision;
- multi-installation test;
- revocation and disconnection test;
- typecheck, tests, and Wrangler dry-run;
- updated documentation and threat model;
- reversible deployment.
