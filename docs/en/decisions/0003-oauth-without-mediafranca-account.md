[Español](../../decisions/0003-autorizacion-sin-cuenta-mediafranca.md)

# ADR 0003 — OAuth without a MediaFranca account

## Status

Accepted for incremental implementation.

## Decision

Vera Conecta is a neutral MCP relay. It does not buy inference, receive OpenAI
or Anthropic keys, or replace a person's ChatGPT or Claude subscription.
MediaFranca operates one public gateway; each Vera Desktop maintains an outbound
connection and retains authority to approve or revoke every remote client.

One grant has two ceremonies:

1. **Manual pilot bearer.** Desktop creates an identity, shows URL and bearer
   once, and can revoke it. Fixed-header forms cannot perform private refresh,
   so the bearer lasts 90 days.
2. **OAuth 2.1.** The client discovers authorization from the MCP URL. The
   browser shows client and scopes; final approval occurs in Vera Desktop.
   Access tokens are short-lived and renewable.

OAuth uses `@cloudflare/workers-oauth-provider`, not a home-grown server. The
relay publishes protected-resource metadata, PKCE, compatible registration,
and tokens bound to the installation URL.

## Consequences

No domain, Cloudflare account, or MediaFranca account is required. The URL only
locates a Vera. Remote client identity never expands beyond approved local
scope. The relay stores hashes and control state, never provider keys, prompts,
pages, blocks, attachments, or MCP results. Claude can prove the bearer journey;
ChatGPT enters beta after public OAuth passes end to end.

## Rejected alternatives

Mandatory MediaFranca account; storing model API keys; implementing OAuth from
scratch; and one provider-specific tunnel. Each adds central identity, inference
brokerage, duplicated security machinery, or fragmented revocation without
improving the core product.
