[Español](../12-despliegue-del-servicio.md)

# Service deployment

For operators of MediaFranca's shared relay or a compatible self-hosted relay;
**not part of normal Vera installation**. See the detailed Cloudflare recipe in
[`06-cloudflare.md`](06-cloudflare.md).

## Topology and prerequisites

The existing `mediafranca.net` zone routes `conecta.mediafranca.net` to one
Worker, which resolves one Durable Object per installation; Vera Desktop opens
an outbound WebSocket. Prerequisites: correct Cloudflare account and plan, clean
reviewed checkout, installed Node dependencies, explicit production authority,
and a random `VERA_CONECTA_TOKEN_PEPPER` outside Git.

## Staging

```sh
cd ~/Sites/vera-conecta
npm ci
npx wrangler login
npx wrangler whoami
npm run check
npm run deploy:staging
```

Verify `/health`; pair a synthetic Vera; prove two-installation isolation;
create two clients and selectively revoke one; cut Desktop during read and
write; confirm logs, errors, and metrics contain no payload or credential.
Current staging is `vera-conecta-staging.mediafranca.workers.dev`, with separate
SQLite Durable Objects, disabled observability/previews, and a staging-only
pepper. Initial ephemeral tests do not prove production availability.

## Shared production

Keep `workers_dev: false` and the custom domain; load the production pepper;
run `npm run check` on the exact versioned commit; deploy only with explicit
authorization; verify Cloudflare-created DNS/TLS without duplicate A/CNAME;
test health, pairing, isolation, revocation, disconnection, and rollback; record
version, time, operator, and result without secrets.

No Worker, domain, or Durable Object is manually created per user. Self-hosters
must use independent secrets, publish their privacy policy, and operate updates,
alerts, quotas, and incident response without weakening protocol isolation.

Rollback preserves the prior Worker version and backward-compatible migrations;
it never deletes Durable Objects or SQLite. If safe service is impossible,
suspend writes before attempting destructive repair.
