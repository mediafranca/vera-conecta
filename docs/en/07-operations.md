[Español](../07-operacion.md)

# Operations

## Initial objectives

Pilot monthly availability 99.5%; detect a lost Desktop connection within 60 s;
automatic reconnect with backoff and jitter; relay p95 overhead below 500 ms
excluding Vera/model; zero persisted payloads; revocation effective within 10 s;
visible cost with alerts before the agreed limit. These are validation targets,
not public promises.

## Visible states

The interface distinguishes “Vera offline,” “client unauthorized,” “service
degraded,” “quota reached,” and “result indeterminate.” “Network error” is not
enough for a non-technical person.

## Minimum runbooks

- **Vera offline:** inspect DO heartbeat, connector version, and reconnects,
  never payload. Return 503 and queue no MCP request.
- **401/403 increase:** separate expiration, revocation, clock skew, and abuse;
  never log tokens or weaken authentication.
- **Indeterminate write:** tell the client to query Vera's state/idempotency;
  do not resend. Keep request ID and operation class without arguments.
- **Confidentiality incident:** close new writes, rotate operational secrets,
  preserve content-free audit metadata, and notify under policy.

## Costs and backups

Measure requests, DO CPU, storage, and active duration; hibernated WebSockets
must not keep objects active. Use alerts rather than a fixed US$5 estimate.
The relay backs up no graph because it stores none. It needs encrypted export of
small control state or a verified re-pairing strategy. Total relay loss may
force client reconnection but must never lose Vera data.
