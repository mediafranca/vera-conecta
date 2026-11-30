[Español](../02-dominio-y-recorridos.md)

# Domain model and journeys

## Actors

- **Owner:** controls their Vera and authorizes clients.
- **Vera Desktop:** hosts the local graph and connector.
- **MCP client:** ChatGPT, Claude, Hermes, or another compatible application.
- **Vera Conecta:** routes and enforces authentication and limits.
- **Local Vera:** validates permissions and executes tools and operations.
- **MediaFranca operator:** deploys and observes health, never content.

## Entities

- **Installation:** durable identity of a Vera Desktop.
- **Public ID:** random string of at least 128 bits, prefixed `vr_`; routes only.
- **Link:** current association between an installation and the relay.
- **Link secret:** authenticates only Desktop↔relay, never MCP.
- **Authorized client:** separate identity per application or device.
- **Grant:** scopes and lifetime given to a client.
- **MCP session:** transport continuity under MCP Streamable HTTP.
- **In-transit request:** ephemeral envelope with ID, method, allowed headers,
  and body fragments.
- **Operational event:** payload-free metadata for availability and abuse.
- **Vera plugin:** editorial projection for catalogs; manifests, icons, and
  skills, but no secrets or relay code.
- **Universal entry point:** `/mcp`; begins authorization and resolves a grant
  to an installation without putting its ID in the public listing.

## Main states

```text
Installation: unregistered -> pairing -> connected <-> disconnected
                                  |              |
                                  +-> revoked <--+

Client: pending -> authorized -> revoked | expired

Request: received -> authenticated -> delivered -> responded
                |              |             |-> result_indeterminate
                |              +-> vera_offline
                +-> rejected
```

## Main journey

1. Vera Desktop requests pairing.
2. The relay issues a short-lived, single-use challenge.
3. Desktop proves possession and receives a public ID and link secret. The
   secret stays in the operating system's secure store.
4. Desktop opens `wss://conecta.mediafranca.net/v/<id>/link`.
5. The person authorizes a client.
6. The client connects to `/v/<id>/mcp` with OAuth or the pilot bearer.
7. The Worker validates form, origin, limits, and credential; the Durable
   Object confirms the installation is linked.
8. The request reaches the local connector with a derived identity.
9. The connector selects the corresponding local Vera credential and calls MCP
   over loopback.
10. The response returns through the same channel to the client.

## Catalog journey

1. The client discovers **Vera** through its plugin, connector, or listing.
2. It opens `https://conecta.mediafranca.net/mcp` and receives OAuth challenge.
3. The person authorizes the client and explicitly chooses a linked Vera.
4. OAuth mints a grant bound to that installation, its scopes, and lifetime.
5. Later requests traverse the same relay to the selected Vera's native MCP
   gateway.

When a person has several Veras, consent must show a selector or create distinct
grants. It never silently chooses by mutable label.

## Revocation

The person revokes a client in Vera Desktop. Desktop removes or suspends the
local credential and tells the relay. The remote token stops authenticating at
once; the installation link and other clients remain active.

## Rotation and loss

- Rotating the link secret invalidates the old one after a short overlap
  confirmed by Desktop.
- Regenerating the public ID cuts all prior URLs.
- Reinstalling Vera requires deliberate recovery or a new installation; a
  public ID alone never adopts an identity.
- If two processes present the same link, the new connection displaces the old
  one and leaves an operational event.

## Open decisions

- Initial OAuth identity provider: Vera account, Cloudflare Access, or external
  provider.
- Installation selector and recovery when no Vera is connected during consent.
- Token, pairing-code, and rotation-overlap lifetimes.
- Whether the first pilot writes or starts strictly read-only.
- Which concrete MCP clients form the v1 compatibility matrix.
