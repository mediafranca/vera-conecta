[Español](../01-producto.md)

# Scope and product

## In one sentence

Vera Conecta lets authorized remote clients—MCP agents or narrow applications
such as Vera Clip—reach a local Vera installation through an outbound
connection that Vera maintains to a relay operated by MediaFranca.

## Naming boundary

- **Vera** is the product, library, and authority.
- **Vera MCP gateway** is a native capability of that library.
- **Vera Desktop** hosts Vera and protects local secrets.
- **Conecta connector** lives in Desktop and opens the outbound link.
- **Vera Conecta** is the shared relay; it carries and limits requests.
- **Vera plugin** is the artifact distributed through catalogs.

Remote access follows `AI client → Vera Conecta → Conecta connector → Vera MCP
gateway → corpus`. No segment makes the relay the owner of Vera's tools, memory,
or decisions.

## Default experience

`conecta.mediafranca.net` will be a shared community service and Vera Desktop's
initial option. A person enables Conecta in Vera, authorizes an AI, and receives
the information needed by that client. They do not create a Cloudflare account,
manage DNS, or run terminal instructions.

Self-hosting remains a sovereign, documented possibility, not a prerequisite.
A self-hosted instance keeps the same network, permission, and revocation
contract as the shared service.

## Problem

ChatGPT, Claude, and other cloud clients cannot call a person's `localhost`
behind NAT. Requiring a public IP, Tailscale, terminal, certificate, or personal
tunnel contradicts Vera's experience. Vera Conecta provides a stable public
gateway without publishing all of Vera.

## Included

- registration and pairing of a Vera Desktop installation;
- opaque public installation ID;
- persistent outbound channel between Desktop and the relay;
- per-installation remote MCP endpoint for the manual pilot;
- HTTP capture channel for Vera Clip, separate from general MCP access;
- separate, revocable, scoped credentials per client;
- transport of MCP requests and responses without persisting their content;
- visible connected, disconnected, degraded, or revoked state;
- limits, content-free operational audit, and connection recovery;
- OAuth 2.1 for the product opened to third parties.

## Product channels

1. **General MCP:** production per-installation pilot for remote clients with
   their own grant.
2. **Narrow capture:** Vera Clip ingress with the `capture` scope, without
   inheriting general read or write access.
3. **Federated notifications:** future optional capability after Acrux's direct
   proof of concept. It will carry signals or cursors; it will neither host
   contributions nor make Conecta the authority of a collective Vera.

Catalog publication adds a universal `/mcp` entry point: OAuth identifies the
person and creates a grant bound to the Vera they explicitly select. The
per-installation route remains for compatibility and self-hosting, but is not
the public product's primary identity.

## Excluded

- hosting Vera's graph or a replica;
- hosting OpenClaw, Hermes, models, or conversations;
- publishing Vera's private human interface;
- synchronizing two Vera installations;
- editing the graph outside Vera's canonical operations;
- turning the relay into a general API for any application;
- claiming MCP compatibility with an application that lacks remote MCP;
- payments, commercial plans, and multi-organization administration in the MVP.

## Non-negotiable principles

1. **The URL locates; a credential authorizes.** Knowing a public ID grants no
   access.
2. **Vera initiates the connection.** No domestic port is opened.
3. **The relay is not memory.** Content exists only in transit.
4. **One identity per client.** Revoking Claude does not disconnect ChatGPT.
5. **Final authority lives in Vera.** The local connector maps a remote identity
   to a Vera credential with equal or narrower scope.
6. **Off means closed.** When Vera Desktop is disconnected, no serviceable copy
   of the graph exists.
7. **Failure is explicit.** A write with an uncertain outcome is never reported
   as completed.
8. **The simple path is the community service.** Shared infrastructure does not
   make MediaFranca custodian of the graph or provider keys.

## Pilot success

A non-technical person installs Vera, enables “Connect an AI,” copies or
authorizes a URL in a compatible client, verifies the agent's identity, queries
their memory, and revokes access without a terminal. No content remains in relay
logs or storage.
