[Español](../05-seguridad-y-privacidad.md)

# Security and privacy

## Trust boundaries

Internet, Cloudflare, operator, Vera Desktop, local Vera, and AI provider are
distinct boundaries. TLS protects transit, but Cloudflare is in the path. The
MVP promise is minimization and non-persistence, not end-to-end encryption that
hides content from the relay.

## Separate credentials

- Public ID: routing, not secret.
- Link secret: Desktop↔relay only.
- Client token/OAuth: client↔relay only.
- Local Vera credential: remains in Desktop and attributes operations.
- Operational secrets: `wrangler secret put`, never plaintext in Git.

Tokens use at least 256 bits, appear once, and are stored as resistant hashes
with an operational pepper. Logs show at most a non-reversible prefix or
derived ID.

## Minimum threats covered by the spec

Public-ID enumeration; bearer theft/reuse; DNS rebinding and hostile `Origin`;
impostor Desktop connection; pairing or envelope replay; installation or
participant confusion; scope escalation; duplicate writes after reconnect;
payload/header/error leakage; memory, CPU, socket, or in-flight exhaustion;
compromised operator or dependency; faulty deployment and rollback; incomplete
deletion after revocation.

## Controls

High entropy, rate limits by installation/client/IP, expiration, nonces,
constant-time comparison, header allowlists, pre-deserialization limits,
streaming, timeouts, immediate revocation, strict CSP for future screens,
lockfile-pinned dependencies, and audited CI.

The local connector calls loopback only and never accepts a credential or
participant proposed by payload. Remote-to-local Vera mapping stays local.

## Records

Allowed: pseudonymous operational IDs, times, bytes, operation class, status,
version, latency, and region. Forbidden: bodies, arguments, results, titles,
tokens, cookies, and arbitrary headers. Initial retention is 14 days for
detailed events and 90 days for aggregate metrics, pending legal confirmation.

## Response and deletion

Revocation invalidates access immediately. Installation deletion removes
Durable Object state and tokens after a recovery period still to be decided.
Deletion needs evidence without preserving deleted content. Confidentiality
incidents suspend writes before prioritizing availability.

## Gates before third parties

External threat-model review; OAuth 2.1 and explicit consent; cross-installation
isolation test; rehearsed rotation and revocation; privacy and data-processing
policy; limits and cost alerts; deployment recovery and rollback; assessment of
Chile's Law 21.719 and processing roles.
