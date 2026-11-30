[Español](../06-cloudflare.md)

# Cloudflare and deployment

## Existing state

`mediafranca.net` is already delegated to the existing Cloudflare account;
Namecheap remains only the registrar. Do not change nameservers, create another
account, or buy PremiumDNS, hosting, or SSL. Cloudflare “Groups” are permission
groups and are not needed.

## Service and resources

Local development and initial staging use Workers Free. Any external beta
requires Workers Paid (about US$5/month base plus overages). Durable Objects use
SQLite and hibernatable WebSockets; Cloudflare manages custom-domain DNS/TLS.

- Production Worker: `vera-conecta`.
- Staging Worker: `vera-conecta-staging` on `workers.dev`.
- Durable Object: `InstallationRelay`; binding: `INSTALLATIONS`.
- Custom domain: `conecta.mediafranca.net`.
- No D1, KV, R2, Queues, or Access in the MVP without a later decision.

## Local preparation and staging

```sh
cd ~/Sites/vera-conecta
npm install
npx wrangler login
npx wrangler whoami
npm run check
npm run deploy:staging
curl https://vera-conecta-staging.mediafranca.workers.dev/health
```

`whoami` must show the account containing `mediafranca.net`. Never store API
tokens in `.env` or Git. Staging uses separate identities and pepper, no real
personal data, and remains on `workers.dev`.

## Production

Review `wrangler.jsonc` and deployment diff; enable Workers Paid; load a random,
environment-specific `VERA_CONECTA_TOKEN_PEPPER` with `wrangler secret put`;
run the full suite, isolation, and revocation tests; deploy the exact clean
commit; verify TLS, `/health`, closed unimplemented routes, and no conflicting
manual DNS. `custom_domain: true` creates route, DNS, and certificate. Production
deployment always needs Herbert's explicit authorization.

## Observability, limits, and rollback

Wrangler observability starts disabled. Enable only after payload-free sampling
and filters exist. Alert on 5xx, 429, disconnected Vera, reconnects, p95 latency,
CPU, and spend. Workers have 128 MB per isolate; bodies must stream and fragment.
Vera Conecta caps the pilot at 10 MiB.

Record each deployment and preserve the prior version. Durable Object schema
changes remain backward compatible for at least one version. Never delete a
class or its storage to repair a deployment.
