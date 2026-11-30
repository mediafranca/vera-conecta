[Español](../../decisions/0001-cloudflare-durable-objects.md)

# ADR 0001: Cloudflare Workers + Durable Objects

Status: provisionally accepted for the pilot.

Use one Worker and one SQLite Durable Object per installation with WebSocket
Hibernation. This matches a persistent, idle outbound connection, avoids an
external coordinator, and keeps DNS/TLS in the existing Cloudflare zone.

Cloud Run remains an alternative if tests reveal incompatibility, protocol
limits, or unexpected cost. Revisit after M2 with measurements, not provider
preference.
