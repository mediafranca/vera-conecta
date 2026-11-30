[Español](VERSIONING.es.md)

# Vera Conecta versioning

Vera Conecta follows [Semantic Versioning](https://semver.org/) and starts at
`0.1.0`. **Every merged advancement increments the version**, including
documentation-only changes. The PR declares the increment and updates together:

1. `package.json` and `package-lock.json`;
2. `src/version.ts`, exposed by `/health` and the landing page;
3. `CHANGELOG.md`, English first and Spanish second.

## Increment rule

- **PATCH** (`0.1.0 → 0.1.1`): documentation, translation, operations, or a
  compatible fix that adds no public capability.
- **MINOR** (`0.1.x → 0.2.0`): compatible capability, newly proven journey,
  additional language, or observable contract expansion. While the product is
  below `1.0.0`, compatibility remains an explicit obligation.
- **MAJOR** (`1.x → 2.0.0`): deliberate break in the public protocol or
  contract. Before `1.0.0`, a break requires at least MINOR, a migration guide,
  and a compatibility window; it never hides in PATCH.

A deployment uses the exact merged version. M0–M5 organize the work; they do
not replace SemVer. A milestone can contain several PATCH releases.

## Automated gate

`npm run check:version` checks local consistency. On every PR, CI compares the
version with the base branch and fails when it did not advance. Version is not
derived from commit count or date: it is a reviewable, auditable decision.
