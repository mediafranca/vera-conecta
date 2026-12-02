[Español](../11-guia-de-uso.md)

# Usage guide

VERA Conecta lets a remote MCP client reach a local VERA without opening ports
or hosting the corpus in the cloud. The recommended endpoint is
`https://conecta.mediafranca.net/mcp`.

The client discovers OAuth 2.1, opens consent in VERA Desktop, and receives a
revocable credential. No secret copying or JSON editing is required when the
client supports OAuth.

## Requirements

- VERA Desktop 0.10.20 or later;
- VERA Conecta enabled and **connected** on the MCP page;
- a client that supports remote Streamable HTTP MCP and OAuth;
- Internet connectivity while the client reaches the library.

No Cloudflare account, domain, public IP, Tailscale, or OpenAI, Anthropic, or
other provider API key is required.

## Recommended journey

1. Open VERA Desktop's **MCP** page.
2. Enable **VERA Conecta** and wait for **connected**.
3. Add the universal URL to the client.
4. The browser opens VERA Desktop through `vera://`. Review the client,
   destination VERA, and requested scopes.
5. Approve or deny locally. Each client receives a separate identity.
6. Run `vera_quien_soy` and verify identity and scopes before reading or
   writing.
7. Revoke the client in VERA when it is no longer needed.

## Claude Code (Anthropic)

```sh
claude mcp add --transport http --scope user vera \
  https://conecta.mediafranca.net/mcp
claude mcp login vera
```

## Codex CLI (OpenAI)

```sh
codex mcp add vera \
  --url https://conecta.mediafranca.net/mcp \
  --oauth-client-registration dcr \
  --oauth-resource https://conecta.mediafranca.net/mcp
```

If the browser does not open, run
`codex mcp login vera --oauth-client-registration dcr`.

These commands were checked against the installed CLIs. Hosted-product and
catalog compatibility is proven separately: sharing MCP does not prove that a
particular interface completes the same OAuth ceremony.

## Scenarios

- **Hosted agent or catalog.** Install VERA's plugin or connector and authorize
  in the browser. The canonical package lives at
  `mediafranca/vera/packages/agent-plugin`; each catalog has its own review and
  publication process.
- **Agent on the same computer.** Use VERA's local MCP gateway directly.
  Conecta is unnecessary when client and library already share a computer or a
  governed private network.
- **Client without OAuth.** The `/v/<public-id>/mcp` route with a manual bearer
  remains temporarily as a deprecated fallback. The credential lasts up to 90
  days and can be revoked in VERA Desktop.

## Scopes

- **Read:** search, traverse, and consult the corpus.
- **Write:** execute operations within VERA's rules and fences.
- **Discard own content:** remove content created by that identity when the
  tool and local credential permit it.

The local credential and scopes govern access; an AI's claimed name grants
nothing. VERA records every operation's provenance.

## Disconnection, privacy, and incidents

The relay has no usable copy of the library. If VERA Desktop disconnects, the
client receives an explicit error. An uncertain write is never presented as
successful.

Content crosses TLS through Cloudflare and the relay. Conecta does not persist
or application-log it, but it does not provide end-to-end encryption invisible
to the operator. The selected AI provider's terms also apply.

Revoke access on VERA's MCP page. If several accesses are unknown, revoke each
and close VERA Desktop to cut the entire link temporarily. Review provenance
before repeating an operation that may have ended indeterminately.
