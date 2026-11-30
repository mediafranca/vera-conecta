[Español](README.es.md)

# Vera Conecta

Vera Conecta is the community bridge between a local
[Vera](https://github.com/mediafranca/vera) installation and an AI that lives on
the Internet. Vera Desktop opens an outbound connection to a shared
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
| **Vera** | Product, library, authority, provenance, and policies |
| **Vera MCP gateway** | Native capability that publishes tools and applies permissions within each Vera |
| **Vera Desktop** | Local application and host; protects operating-system secrets |
| **Conecta connector** | Desktop component that maintains the outbound link and translates remote identities |
| **Vera Conecta** | Shared service that carries requests without persisting the graph |
| **Vera plugin** | Catalog package that presents Vera and teaches its connection journeys |
| **AI client** | External participant with its own identity, scopes, and revocation |

Catalogs publish **Vera**. Conecta is the remote infrastructure that makes
Vera's MCP gateway reachable; it is not another library or the owner of its
tools.

```mermaid
flowchart LR
    AI[ChatGPT, Claude, or another MCP client]
    Relay[conecta.mediafranca.net<br/>shared relay]
    Desktop[Vera Desktop<br/>local connector]
    Graph[(Local Vera<br/>sovereign graph)]

    AI -->|HTTPS + revocable credential| Relay
    Desktop -->|outbound WebSocket| Relay
    Desktop -->|MCP over loopback| Graph
```

The relay carries requests while Vera is connected. It does not host a graph
copy, receive OpenAI or Anthropic keys, or purchase inference. Subscriptions and
conversations remain with the AI client; memory, authority, and provenance
remain in Vera.

## Document audiences

- **Users:** [connection and usage guide](docs/en/11-usage-guide.md).
- **MediaFranca or self-hosting operators:**
  [service deployment](docs/en/12-service-deployment.md).
- **Development and security review:** [technical index](#technical-documentation),
  Allium specs, and ADRs.
- **Public explanation and philosophy:**
  [canonical Vera page](https://vera.mediafranca.net/vera-conecta/).

## Two ways to participate

### Use the published version

The simple path is to install Vera Desktop, enable Conecta, and use the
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
Each Vera Desktop links to it through an outbound connection. Self-hosting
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
- end-to-end client → relay → Desktop → local MCP → Vera journey;
- narrow Vera Clip channel, separate from general MCP access;
- 58 relay tests and complete Vera Desktop packaging verified.

The production journey was verified with two ephemeral Vera installations:
pairing, outbound WebSocket, real MCP reads, isolation, revocation,
disconnection, and reconnection. The corpus remained local and test
installations were revoked.

OAuth 2.1, complete Streamable HTTP, another person's persistent installation,
and the beta security gates remain pending. The evidence for each milestone is
recorded in the [implementation roadmap](docs/en/09-roadmap.md); partial code or
tests are not presented as general availability.

The current production route `https://conecta.mediafranca.net/v/<id>/mcp` is
the manual per-installation pilot. Catalog publication requires the universal
`https://conecta.mediafranca.net/mcp` entry point, where OAuth selects the
authorized Vera. It is not implemented yet.

### Planned compatibility

- **Claude with a fixed header:** the bearer pilot is implemented and deployed;
  it requires Vera Desktop 0.6.11 or later.
- **ChatGPT:** requires the M4 OAuth 2.1 flow and is not yet offered as an
  end-user connection.
- **Other MCP clients:** depend on remote MCP with a fixed bearer or Conecta's
  future OAuth. Each client must be explicitly verified.

## Principles

1. The library stays local and under Vera's authority.
2. Vera initiates the connection; no domestic port is opened.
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
14. [Publishing Vera in catalogs](docs/en/13-catalog-publication.md)
15. [Internationalization](docs/en/i18n.md)
16. [Versioning](VERSIONING.md)

## Related projects

- [**Vera**](https://github.com/mediafranca/vera) governs the corpus, identity,
  provenance, and local operations.
- [**Vera Conecta**](https://github.com/mediafranca/vera-conecta) carries
  authorized requests without hosting the graph.
- [**Vera Clip**](https://github.com/mediafranca/vera-clip) captures selections
  and articles through a narrow, revocable capability.

All three repositories share one boundary: network convenience never becomes
authority over memory. Their contracts, versions, and tests evolve separately,
but an integration is compatible only after the cross-repository journey works
end to end.

## A MediaFranca initiative

[![MediaFranca](https://raw.githubusercontent.com/mediafranca/mediafranca.github.io/refs/heads/main/assets/logo/mf.svg)](https://mediafranca.net/)

Vera, Vera Conecta, and Vera Clip are a
[MediaFranca](https://mediafranca.net/) initiative: convivial infrastructure
for sovereign, legible, and portable knowledge.

## Development

```sh
npm install
npm run check
npm run dev
```

Do not run `npm run deploy:production` or attach the domain without security
review and Herbert's explicit authorization. Secrets are loaded through
Wrangler and never written to Git, examples, issues, or logs.

[![CI](https://github.com/mediafranca/vera-conecta/actions/workflows/ci.yml/badge.svg)](https://github.com/mediafranca/vera-conecta/actions/workflows/ci.yml)
[![Version](https://img.shields.io/badge/version-0.2.0-blue)](CHANGELOG.md)
[![License](https://img.shields.io/github/license/mediafranca/vera-conecta)](LICENSE)
[![Discussions](https://img.shields.io/github/discussions/mediafranca/vera-conecta)](https://github.com/mediafranca/vera-conecta/discussions)
[![Open issues](https://img.shields.io/github/issues/mediafranca/vera-conecta)](https://github.com/mediafranca/vera-conecta/issues)
[![Last commit](https://img.shields.io/github/last-commit/mediafranca/vera-conecta)](https://github.com/mediafranca/vera-conecta/commits/main)
