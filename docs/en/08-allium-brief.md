[Español](../08-allium-brief.md)

# Allium elicitation brief

This prepares the conversation; it does not replace specs. Allium describes
**what Vera Conecta guarantees** while architecture and Cloudflare documents
describe the proposed implementation.

## Suggested specification boundary

1. `installation-link.allium`: registration, pairing, connection, rotation,
   and revocation.
2. `client-grants.allium`: authorization, scopes, expiration, and revocation.
3. `mcp-relay.allium`: acceptance, delivery, response, disconnection, timeout,
   and uncertainty.
4. `privacy-and-audit.allium`: allowed/forbidden data, retention, deletion.
5. `service-operations.allium`: degradation, limits, versions, rollback.

OAuth, WebSocket, Cloudflare, and storage are implementation unless actors can
observe their behavior.

## Processes and outcomes

Pair an installation without exposing Vera; connect exactly one legitimate
Desktop; authorize only consented scopes; relay once to the correct Vera or end
explicitly; revoke one client without affecting others; recover without mixing
installations or duplicating writes; delete relay state without touching the
local graph.

## Candidate invariants

A public ID never authorizes; requests never cross installations; remote scope
never expands locally; the relay persists no MCP content or Vera secret;
revocation blocks new requests; ambiguous writes never retry automatically;
success matches request, session, and installation; deleted installations do
not reveal prior existence; disconnection never makes the relay a usable copy.

## Surfaces and open questions

Surfaces cover connection state, consent and clients, MCP errors, content-free
operator events, and version compatibility. Elicitation must decide write vs
read-only pilot, scopes, offline authorization, lifetimes and deletion,
simultaneous Desktop links, reinstall recovery, v1 clients, indeterminate-write
response, accepted metadata/retention, public-ID regeneration, consent without
dynamic OAuth, and a budget-supported SLO.

Starter scenario: Ana connects Claude with read/write, reads a page, creates a
block, revokes Claude while keeping ChatGPT, and loses Wi-Fi during the write.
