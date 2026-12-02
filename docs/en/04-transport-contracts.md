[Español](../04-protocolo.md)

# Transport contracts

## Public MCP

The universal entry point is `/mcp`: it advertises OAuth 2.1 discovery, requires
PKCE, and routes POST and DELETE to the authorized installation. Clients must
accept `application/json` and `text/event-stream`. GET explicitly returns `405`
while the server has no server-initiated notifications; Streamable HTTP permits
that response and it avoids pretending an SSE channel exists.

The legacy `/v/<id>/mcp` route keeps POST and DELETE with a manual bearer during
the migration window. None becomes an invented REST API.

The server validates `Origin` for every connection. It accepts an explicit list
of known clients, no `Origin` for conforming native clients, and origins
authorized during OAuth. It never reflects arbitrary origins or uses `*` with
credentials.

## Link WebSocket

Desktop presents protocol version, public installation ID, nonce and proof
bound to the link secret, Vera version and MCP capabilities, and an ephemeral
connection ID. The relay returns negotiated version, heartbeat, and limits. The
Durable Object uses the hibernatable API, not ordinary WebSocket listeners.

## Vera Clip captures

`POST /v/:installation/captures` carries a confirmed capture to Vera's canonical
capture gateway. It is not MCP and accepts no general graph operation. The
credential authorizes only `capture`; Vera validates size, shape, provenance,
and idempotency again.

The relay stores nothing when Vera is offline: it returns `503 vera_offline`
and Vera Clip keeps the pending local copy. A failure after delivery but before
acknowledgement is indeterminate; the client can retry the same idempotency key,
never invent a second capture under another identity.

## Internal envelope

```text
request_id, session_id?, method, path, safe_headers,
principal_id, scopes, deadline, chunk_sequence, bytes
```

`request_id` is random and unique. Initial fragments are at most 64 KiB. The
pilot caps requests at 10 MiB. The public bearer is never forwarded after
validation.

## Delivery semantics

- Reads may retry only when Desktop did not acknowledge receipt.
- Writes never retry after ambiguous delivery.
- Vera keeps canonical idempotency through `originId`.
- Socket loss after accepting a write and before response returns
  `result_indeterminate`; the relay never claims success or blindly resends.
- Initial maximum: 32 concurrent requests per installation, 8 per client.
- Initial deadline: 120 s, extended only by explicit stream activity.

## Public errors

`401` authentication; `403` scope/origin/installation refusal; `404` hides the
difference between missing and revoked IDs; `409` displaced link or incompatible
session; `413` product limit; `429` quota with `Retry-After`; `503 vera_offline`;
`504` inconclusive timeout. Bodies reveal no page, person, or installation
beyond what an authorized credential already knows.

## Compatibility

MCP Inspector and Hermes come first. ChatGPT, Claude, and other clients are
added only after their concrete product supports remote MCP and its real
ceremony is documented. A model name does not imply MCP support.
