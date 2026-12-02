[Español](../13-publicacion-en-catalogos.md)

# Publishing Vera in catalogs

## Publishable identity

The listing is called **Vera**. Vera Conecta is the remote transport that lets a
hosted client reach a local Vera's MCP gateway while Vera Desktop is connected.
The catalog neither installs another memory nor hosts a copy of the corpus.

```mermaid
flowchart LR
    Catalog[Plugin or Vera connector]
    AI[AI client]
    Relay[Vera Conecta\nshared relay]
    Connector[Conecta connector\nin Vera Desktop]
    MCP[Vera MCP gateway]
    Corpus[(Local corpus)]

    Catalog --> AI
    AI -->|HTTPS + OAuth| Relay
    Relay -->|authorized request| Connector
    Connector -->|loopback + local identity| MCP
    MCP --> Corpus
```

## Repository boundary

`mediafranca/vera` owns `packages/agent-plugin`: manifests, icons, skill, review
cases, and MCP Registry metadata. That source evolves with the real tool catalog
and schemas.

`mediafranca/vera-conecta` owns the Worker, Durable Objects, OAuth, protocol,
privacy, deployment, and relay compatibility. No catalog ZIP mixes Worker code,
Wrangler secrets, or installation configuration.

## State by layer

| Layer | Implemented | Next gate | Catalog requirement |
|---|---|---|---|
| Vera | governed MCP tools and base annotations | audit mixed operations | exact title, schema, and effect per tool |
| Vera Desktop | outbound link, secure custody, clients, revocation, and OAuth decisions through `vera://` | test the installed package | understandable connection and revocation |
| Vera Conecta | per-installation relay, legacy bearer, universal `/mcp`, discovery, PKCE, refresh, and isolation | deploy and test real clients | stable HTTPS, discovery, PKCE, and scopes |
| Vera plugin | package, skill, and universal MCP | icons, demo, and real-endpoint validation | ZIP/repo, legal pages, support, and evidence |

## Universal endpoint

The shared listing uses `https://conecta.mediafranca.net/mcp`. When a request is
not authenticated, that resource announces OAuth metadata. Consent shows the
Vera that will receive access and the requested scopes; the resulting token is
bound to that installation. If Desktop is closed, the relay has no remote copy
to serve.

`https://conecta.mediafranca.net/v/<id>/mcp` remains for the manual pilot,
compatibility, and self-hosting. It is not the catalog's primary identity, and a
fixed bearer is not the public onboarding ceremony.

## Projections

- **MCP Registry:** `net.mediafranca/vera`, universal remote Streamable HTTP.
- **OpenAI:** portable plugin with MCP, OAuth, onboarding skill, five positive
  cases, three negative cases, icons, and review video.
- **Claude:** submit the remote connector and GitHub plugin separately; the
  skill teaches identity, scopes, provenance, and revocation.
- **Google Connected Apps:** one MCP URL, 512 px icon, short description,
  capabilities, prompts, verified domain, and non-personal review account.

## Gates before submission

1. Deploy `/mcp`, OAuth, PKCE, discovery, and explicit Vera selection.
2. Test two installations, revocation, disconnection, expiration, and refresh.
3. Run the real journey in ChatGPT and Claude; one does not prove the other.
4. Enable writes only afterward; then test uncertain outcomes and no retry under
   network cuts.
5. Maintain a demonstration Vera with synthetic data and controlled reset.
6. Audit tools and separate read, write, and discard where a surface mixes them.
7. Publish and review product, support, privacy, and terms.
8. Validate the `mediafranca/vera` package and record the review journey.
9. Publish MCP Registry before projecting the same contract to every catalog.

Static validation does not count as a publishable service. The first closure
requires a catalog client to complete OAuth, run `vera_quien_soy` and
`vera_buscar`, revoke access, and remain isolated from another Vera. Writes have
a later closure with a synthetic fixture, attribution, and network cut.
