[Español](CONTRIBUTING.es.md)

# Contributing to Vera Conecta

Vera Conecta protects remote access to sovereign memory. A contribution
improves transport, security, or understanding without turning the relay into
the corpus owner, a central identity, or content storage.

## Two ways to collaborate

1. **Use the published version.** Install Vera Desktop, use Conecta for real
   work, and join [Discussions](https://github.com/mediafranca/vera-conecta/discussions).
   Reproducible defects belong in Issues; open questions and experience belong
   in Discussions.
2. **Work from source.** Clone the repository, install dependencies, run the
   Worker locally, create a branch, and open a PR to `main`.

```sh
git clone https://github.com/mediafranca/vera-conecta.git
cd vera-conecta
npm ci
npm run check
npm run dev
```

## Rule for every advancement

- one short-lived branch and one concern;
- contract or spec before new behavior;
- two-installation isolation tests whenever a request touches data;
- no payload, secret, title, block, or attachment in logs or storage;
- SemVer increment and ES/EN entry in `CHANGELOG.md`;
- English-first repository documentation and a maintained Spanish entry point;
- living Spanish product documentation updated at vera.mediafranca.net;
- green `npm run check` before push.

Protocol changes coordinate their proof with
[`mediafranca/vera`](https://github.com/mediafranca/vera). Capture changes also
test [`mediafranca/vera-clip`](https://github.com/mediafranca/vera-clip). A test
at one endpoint does not make the cross-repository journey compatible.

## Pull request

The PR states the guarantee it preserves, what was proven end to end, its SemVer
increment, and what remains out of scope. A PR never deploys production, creates
Cloudflare infrastructure, loads secrets, or changes DNS without explicit
authorization.

Discussion is welcome; vagueness is not merged. An early proposal can mature in
public before becoming a task.
