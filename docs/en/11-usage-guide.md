[Español](../11-guia-de-uso.md)

# Usage guide

This guide describes the shared `conecta.mediafranca.net` pilot. The relay is in
production and Vera Desktop 0.6.11 or later contains the connector. Manual
bearer works with clients that accept a remote MCP URL and fixed header; OAuth
2.1 is not available yet.

## Requirements

Vera Desktop 0.6.11+, an AI account or subscription whose product supports
remote MCP, and Internet connectivity while that AI reaches the library. No
Cloudflare account, domain, public IP, Tailscale, terminal, or provider API key
is required.

## Journey

1. Open Vera Desktop's **MCP** page.
2. Under **Vera Conecta**, choose **enable Vera Conecta**.
3. Wait for **connected**.
4. Name the client and grant only required read, write, or own-content discard.
5. Vera shows an MCP URL and credential once. Store it in the client, never in
   notes, chats, or screenshots.
6. Run `vera_quien_soy` and verify identity and scopes before reading or writing.
7. Return to the page to inspect or revoke one access without affecting others.

## Claude bearer pilot

Use `https://conecta.mediafranca.net/v/<public-id>/mcp`, the `authorization`
header, and `Bearer <credential-shown-by-Vera>`. It lasts up to 90 days but can
be revoked immediately.

## ChatGPT requires OAuth

ChatGPT is not yet part of the end-user pilot. Conecta must publish OAuth 2.1
discovery and authorization so consent can be approved in Vera Desktop without
a MediaFranca account. Never paste the manual bearer into a form that cannot
protect and revoke it correctly.

## Scopes, offline behavior, and privacy

Read searches and consults; write follows Vera's rules and fences; discard of
own content removes only content created by that identity when allowed. The
local credential, not a claimed AI name, governs every operation. When Vera is
closed, the relay has no usable library copy and returns an explicit error. An
uncertain write is never presented as successful.

Content crosses TLS through Cloudflare and the relay. Conecta does not persist
or application-log it, but the MVP does not hide it end-to-end from the
operator. The selected AI provider's own terms also apply.

## Revoke or contain an incident

Revoke the client in Vera's MCP page. If several accesses are unknown, revoke
each and close Vera Desktop to cut the whole link temporarily. Never reuse the
one-time credential. Review provenance in Vera before repeating an operation
that may have ended indeterminately.
