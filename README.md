<p align="center">
  <img src="docs/assets/vera-mark.svg" width="100" alt="VERA mark">
</p>

# VERA Conecta

*English · [Español](README.es.md)*

VERA Conecta is the community bridge between a local
[VERA](https://github.com/mediafranca/vera) installation and an AI that lives on
the Internet. VERA Desktop opens an outbound connection to a shared
MediaFranca relay; the person does not install Cloudflare, buy a domain, open
ports, or publish their library.

> Canonical user documentation is published at
> [VERA Conecta](https://vera.mediafranca.net/vera-conecta/). This repository
> holds the technical contract, operational guide, and verifiable implementation
> state.

The Spanish public documentation is the original source and remains the most
current version at [vera.mediafranca.net](https://vera.mediafranca.net/vera-conecta/).
English documentation broadens international access and always links back to
that source.

## What each piece is

| Name | Responsibility |
|---|---|
| **VERA** | Product, library, authority, provenance, and policies |
| **VERA MCP gateway** | Native capability that publishes tools and applies permissions within each VERA |
| **VERA Desktop** | Local application and host; protects operating-system secrets |
| **Conecta connector** | Desktop component that maintains the outbound link and translates remote identities |
| **VERA Conecta** | Shared service that carries requests without persisting the graph |
| **VERA plugin** | Catalog package that presents VERA and teaches its connection journeys |
| **AI client** | External participant with its own identity, scopes, and revocation |

Catalogs publish **VERA**. Conecta is the remote infrastructure that makes
VERA's MCP gateway reachable; it is not another library or the owner of its
tools.

```mermaid
flowchart LR
    AI[ChatGPT, Claude, or another MCP client]
    Relay[conecta.mediafranca.net<br/>shared relay]
    Desktop[VERA Desktop<br/>local connector]
    Graph[(Local VERA<br/>sovereign graph)]

    AI -->|HTTPS + revocable credential| Relay
    Desktop -->|outbound WebSocket| Relay
    Desktop -->|MCP over loopback| Graph
```

The relay carries requests while VERA is connected. It does not host a graph
copy, receive OpenAI or Anthropic keys, or purchase inference. Subscriptions and
conversations remain with the AI client; memory, authority, and provenance
remain in VERA.

## Document audiences

- **Users:** [connection and usage guide](docs/en/11-usage-guide.md).
- **MediaFranca or self-hosting operators:**
  [service deployment](docs/en/12-service-deployment.md).
- **Development and security review:** [technical index](#technical-documentation),
  Allium specs, and ADRs.
- **Public explanation and philosophy:**
  [canonical VERA page](https://vera.mediafranca.net/vera-conecta/).

## Two ways to participate

### Use the published version

The simple path is to install VERA Desktop, enable Conecta, and use the
community service. No clone or build is required. This community contributes by
using the system for real purposes, describing friction, testing its promises,
and opening conversations or reproducible reports.

### Work from a live checkout

People who want to adapt or develop the system clone the repository, run the
Worker locally, create a short-lived branch, and propose a pull request. This is
the ideal path for code, specs, documentation, translations, and tests. A local
adaptation may explore; a change returning upstream preserves the contract,
increments SemVer, and passes the shared gates.

Early questions and proposals belong in
[GitHub Discussions](https://github.com/mediafranca/vera-conecta/discussions);
reproducible defects and bounded tasks in
[Issues](https://github.com/mediafranca/vera-conecta/issues); the complete
workflow is in [CONTRIBUTING.md](CONTRIBUTING.md).

## Product decision

The default path is the shared community relay at `conecta.mediafranca.net`.
Each VERA Desktop links to it through an outbound connection. Self-hosting
remains available to communities and institutions that need it, but is not a
requirement or the initial experience.

The URL locates an installation; it never authorizes by itself. Each AI gets
its own identity, scopes, and credential. A person can revoke one client without
disconnecting the others.

## Verified state

The relay operates in production at
[`https://conecta.mediafranca.net`](https://conecta.mediafranca.net); `/health`
reports protocol 1 and the deployed SemVer. Staging remains separate at
`https://vera-conecta-staging.mediafranca.workers.dev`.

- installation pairing and hibernatable outbound WebSocket;
- per-installation remote MCP endpoint;
- separate client grants with read, write, and discard scopes;
- revocable 90-day manual bearer shown once;
- Desktop UI to enable Conecta and authorize, list, and revoke clients;
- end-to-end client → relay → Desktop → local MCP → VERA journey;
- narrow VERA Clip channel, separate from general MCP access;
- OAuth 2.1 discovery, dynamic registration, PKCE, access/refresh tokens, and
  visible consent inside VERA Desktop;
- the complete relay suite and VERA Desktop packaging verified.

The production journey was verified with two ephemeral VERA installations:
pairing, outbound WebSocket, real MCP reads, isolation, revocation,
disconnection, and reconnection. The corpus remained local and test
installations were revoked.

OAuth 2.1, PKCE, and consent inside VERA Desktop are deployed. The production
journey was verified with dynamic registration, local approval, access/refresh
tokens, a real MCP request, and revocation. Each hosted client and catalog still
needs its own real-interface test; a synthetic journey does not replace those
reviews. Evidence is recorded in the
[implementation roadmap](docs/en/09-roadmap.md).

The recommended endpoint is `https://conecta.mediafranca.net/mcp`: OAuth selects
the authorized VERA without copied secrets. The per-installation
`https://conecta.mediafranca.net/v/<id>/mcp` bearer route remains as a deprecated
fallback for clients that do not yet complete OAuth.

### Compatibility

- **Claude Code:** the CLI supports remote MCP and OAuth; the guide provides
  add and login commands.
- **Codex CLI:** the CLI supports Streamable HTTP, DCR, and OAuth login; the
  guide provides a reproducible command.
- **Hosted ChatGPT, Claude, and other catalogs:** infrastructure is ready; the
  package still needs validation and publication in each real product.
- **Clients without OAuth:** may temporarily use the legacy per-installation
  bearer, revocable from VERA Desktop.

## Principles

1. The library stays local and under VERA's authority.
2. VERA initiates the connection; no domestic port is opened.
3. The relay minimizes metadata and persists no pages, blocks, prompts, or MCP
   responses.
4. Cloudflare is in the path and terminates TLS: the promise is minimization and
   non-persistence, not cryptographic invisibility of the relay.
5. One credential per client enables attribution and revocation without shared
   secrets.
6. An uncertain operation is never reported as completed.

## Technical documentation

English is the repository's primary language. Human-facing product surfaces
remain bilingual, and every maintained document has a Spanish pair with a
reciprocal link, as governed by the [i18n contract](docs/en/i18n.md). The
living Spanish product documentation remains the original and most current
source at vera.mediafranca.net.

1. [Scope and product](docs/en/01-product.md)
2. [Domain model and journeys](docs/en/02-domain-and-journeys.md)
3. [Architecture](docs/en/03-architecture.md)
4. [Transport contracts](docs/en/04-transport-contracts.md)
5. [Security and privacy](docs/en/05-security-and-privacy.md)
6. [Cloudflare and deployment](docs/en/06-cloudflare.md)
7. [Operations](docs/en/07-operations.md)
8. [Allium brief](docs/en/08-allium-brief.md)
9. [Implementation roadmap](docs/en/09-roadmap.md)
10. [Primary technical sources](docs/en/10-sources.md)
11. [Usage guide](docs/en/11-usage-guide.md)
12. [Service deployment](docs/en/12-service-deployment.md)
13. [ADR 0003 — authorization without a MediaFranca account](docs/en/decisions/0003-oauth-without-mediafranca-account.md)
14. [Publishing VERA in catalogs](docs/en/13-catalog-publication.md)
15. [Internationalization](docs/en/i18n.md)
16. [Versioning](VERSIONING.md)

## Related projects

- [**VERA**](https://github.com/mediafranca/vera) governs the corpus, identity,
  provenance, and local operations.
- [**VERA Conecta**](https://github.com/mediafranca/vera-conecta) carries
  authorized requests without hosting the graph.
- [**VERA Clip**](https://github.com/mediafranca/vera-clip) captures selections
  and articles through a narrow, revocable capability.

All three repositories share one boundary: network convenience never becomes
authority over memory. Their contracts, versions, and tests evolve separately,
but an integration is compatible only after the cross-repository journey works
end to end.

## Development

```sh
npm install
npm run check
npm run dev
```

Do not run `npm run deploy:production` or attach the domain without security
review and Herbert's explicit authorization. Secrets are loaded through
Wrangler and never written to Git, examples, issues, or logs.

## License

VERA Conecta is released under [GNU AGPL-3.0-only](LICENSE), consistent with
VERA and VERA Clip.

<p align="center">
  <img src="docs/assets/raised-fist.svg" width="104" alt="Raised fist">
</p>

<p align="center"><strong>Digital sovereignty</strong></p>

<p align="center">
  <small>Raised fist: Eugenio Hansen, OFS — own work,
  <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>, via
  <a href="https://commons.wikimedia.org/w/index.php?curid=65787095">Wikimedia Commons</a>.</small>
</p>

<div align="center">
  <img src="https://raw.githubusercontent.com/mediafranca/mediafranca.github.io/refs/heads/main/assets/logo/mf.svg" width="72" alt="MediaFranca">
  <p>
    <a href="https://github.com/mediafranca/vera">VERA</a> ·
    <a href="https://github.com/mediafranca/vera-conecta">VERA Conecta</a> ·
    <a href="https://github.com/mediafranca/vera-clip">VERA Clip</a>
  </p>
  <p>Three repositories, one <a href="https://mediafranca.net/">MediaFranca</a> initiative.</p>
  <p>
    <a href="https://github.com/mediafranca/vera-conecta/actions/workflows/ci.yml"><img src="https://github.com/mediafranca/vera-conecta/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
    <a href="https://github.com/mediafranca/vera-conecta/releases"><img src="https://img.shields.io/github/v/release/mediafranca/vera-conecta?include_prereleases" alt="GitHub release"></a>
    <a href="LICENSE"><img src="https://img.shields.io/github/license/mediafranca/vera-conecta" alt="License"></a>
    <a href="https://github.com/mediafranca/vera-conecta/discussions"><img src="https://img.shields.io/github/discussions/mediafranca/vera-conecta" alt="Discussions"></a>
    <a href="https://github.com/mediafranca/vera-conecta/issues"><img src="https://img.shields.io/github/issues/mediafranca/vera-conecta" alt="Open issues"></a>
    <a href="https://github.com/mediafranca/vera-conecta/commits/main"><img src="https://img.shields.io/github/last-commit/mediafranca/vera-conecta" alt="Last commit"></a>
  </p>
</div>
