[Español](../03-arquitectura.md)

# Architecture

## Overview

```mermaid
flowchart LR
    subgraph Cloud[Internet]
      AI[AI client<br/>ChatGPT, Claude, other MCP]
      Relay[Vera Conecta<br/>Worker + Durable Object]
    end
    subgraph Device[Person's computer]
      Desktop[Vera Desktop]
      Gateway[Local MCP gateway]
      Vera[(Vera library)]
    end

    AI -->|HTTPS + OAuth or bearer| Relay
    Desktop -->|persistent outbound WebSocket| Relay
    Desktop -->|loopback + local credential| Gateway
    Gateway -->|attributed operations| Vera
```

The asymmetry is deliberate: the relay is Internet-reachable; the library is
not. Desktop keeps the only outbound link and maps each remote identity to a
local credential with equal or narrower scope.

## Components

### Edge Worker

Terminates HTTPS and validates routes, `Origin`, authentication, sizes, and
quotas. It resolves the public ID to the installation's deterministic Durable
Object and will serve OAuth discovery, health, and a minimal future console.
It is a Cloudflare Worker, not a browser Service Worker.

### `InstallationRelay` Durable Object

One object exists per installation. It maintains Vera Desktop's hibernatable
WebSocket, correlates in-flight requests, and keeps only minimum metadata: link
state, credential hashes, revocations, counters, and protocol version. It uses
Durable Object SQLite storage.

### Vera Desktop connector

Lives in Vera, not in the Worker. It reconnects with backoff, stores secrets in
Keychain/Credential Manager/libsecret, maps relay envelopes to MCP calls at
`127.0.0.1`, and applies local Vera identity. It never listens publicly.

### Authorization without central identity

Conecta receives neither the AI-provider account nor its keys. In the pilot,
Desktop issues a revocable bearer; in beta, the Worker uses OAuth 2.1 and
Desktop resolves consent. The grant—client, installation, scopes—is the same.
The public URL is an opaque locator. Listing, issuing, or revoking clients needs
the link secret held only by Desktop.

```mermaid
sequenceDiagram
    actor O as Library owner
    participant UI as VERA: Connections
    participant Desktop as Vera Desktop
    participant Secure as OS secure store
    participant Relay as Vera Conecta
    participant MCP as Local MCP gateway
    participant G as Sovereign graph

    O->>UI: enable and pair Vera Conecta
    UI->>Desktop: request pairing
    Desktop->>Relay: claim single-use challenge
    Relay-->>Desktop: public id + link secret
    Desktop->>Secure: encrypt and store secret
    Desktop->>Relay: open outbound WebSocket
    Relay-->>Desktop: request with identity and scopes
    Desktop->>MCP: map to revocable local credential
    MCP->>G: execute under Vera authority
    G-->>MCP: result with provenance
    MCP-->>Desktop: local response
    Desktop-->>Relay: correlated response
    UI-->>O: state, clients, scopes, and revocation

    Note over Relay,G: The relay stores no pages, blocks, prompts, or responses
```

Lifecycle, secret custody, and local credential mapping live in
`mediafranca/vera`. This repository owns the network contract, Worker, Durable
Objects, and simulators. Envelope or pairing changes require both repositories
to be updated and tested before declaring protocol compatibility. Cotito is a
participant in a Vera instance, not part of Vera Conecta.

## Planned routes

- `GET /health`: deployment health without user state.
- `POST /pairings`: begin abuse-protected pairing.
- `POST /pairings/:code/claim`: single claim.
- `GET /v/:installation/link`: authenticated Desktop WebSocket upgrade.
- `POST|GET|DELETE /v/:installation/mcp`: MCP Streamable HTTP.
- `POST /v/:installation/captures`: narrow Vera Clip deposit with `capture`
  scope; no graph read or arbitrary operations.
- OAuth metadata under `/.well-known/*` and later `/authorize`, `/token`, and
  `/register`.
- authenticated client revocation control.

## Why Durable Objects

The dominant pattern is one persistent, mostly idle connection per
installation. WebSocket Hibernation evicts the object without closing the
socket. One object serializes link state without external coordination. Cloud
Run would keep or bill instances for open connections and require replica
coordination.

## Persisted data

Allowed: version, timestamps, state, peppered token hashes, scopes, counters,
revocations, random IDs, and last classified error codes.

Forbidden: page names, blocks, prompts, tool arguments/results, original
`Authorization` headers, attachments, transcripts, local Vera secrets, and
response content.

## Environment separation and scale

Local uses disposable Miniflare data; staging uses a separate workers.dev
identity with no real memories; production uses `conecta.mediafranca.net`.
Namespaces, tokens, secrets, and data are never reused. Public ID selects one
Durable Object, eliminating manual sticky sessions. Bodies stream and WebSocket
fragments prevent large payload retention within the 128 MB memory limit.
