[Español](../../decisions/0002-relay-sin-grafo.md)

# ADR 0002: the relay does not store the graph

Status: accepted.

Vera Conecta persists only control state. Pages, blocks, attachments, prompts,
and responses cross ephemeral memory and never enter logs. If Vera Desktop is
off, content is unavailable.

This sacrifices offline cloud-connector operation and deferred content queues,
but preserves Vera's sovereign boundary and reduces intrusion impact.
