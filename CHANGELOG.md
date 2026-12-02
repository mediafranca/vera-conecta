# Registro de cambios · Changelog

Each release is described first in English and then in Spanish.
Cada versión se describe primero en inglés y luego en español.

## [0.3.2] — 2026-12-02

### English

- Rebuilds the public service page with Lucienne's exact light and dark tokens,
  complete English/Spanish parity, an explicit request path, boundaries,
  scenarios, repository ownership, and a clear operational footer.
- Publishes verified Claude Code and Codex CLI setup commands and aligns the
  usage, catalog, and README documentation with the deployed OAuth service.

### Español

- Reconstruye la página pública con los tokens claros y oscuros exactos de
  Lucienne, paridad completa español/inglés, recorrido explícito, límites,
  escenarios, responsabilidades por repositorio y pie operativo claro.
- Publica comandos verificados para Claude Code y Codex CLI y alinea la guía,
  la publicación en catálogos y los README con el servicio OAuth desplegado.

## [0.3.1] — 2026-12-02

### English

- Gives staging and production separate OAuth issuers, resource audiences, and
  KV namespaces, so staging can prove the complete flow without minting tokens
  for production.
- Restricts dynamic OAuth metadata to the two deployed origins and fixes the
  behaviour with an explicit staging discovery regression.

### Español

- Da a staging y producción emisores, audiencias de recurso y namespaces KV
  OAuth separados, para que staging pruebe el recorrido completo sin emitir
  tokens para producción.
- Restringe los metadatos OAuth dinámicos a los dos orígenes desplegados y fija
  el comportamiento con una regresión explícita de discovery en staging.

## [0.3.0] — 2026-12-02

### English

- Adds the universal `/mcp` endpoint with OAuth 2.1 discovery, dynamic client
  registration, PKCE, short access tokens, refresh tokens, and resource-bound
  routing through Cloudflare's maintained OAuth provider.
- Opens Vera Desktop through `vera://`, shows the requesting client and scopes,
  and requires the local owner to approve or deny before a token can be issued.
- Keeps `/v/<id>/mcp` as a deprecated migration fallback and proves isolation,
  PKCE, consent, token issuance, and an MCP round trip in workerd.

### Español

- Añade la entrada universal `/mcp` con discovery OAuth 2.1, registro dinámico,
  PKCE, tokens de acceso breves, refresco y encaminamiento ligado al recurso
  mediante el proveedor OAuth mantenido por Cloudflare.
- Abre Vera Desktop mediante `vera://`, muestra cliente y alcances solicitados,
  y exige aprobación o rechazo local antes de emitir un token.
- Conserva `/v/<id>/mcp` como fallback de migración deprecado y prueba en
  workerd aislamiento, PKCE, consentimiento, emisión y un recorrido MCP.

## [0.2.1] — 2026-12-02

### English

- Aligns VERA Conecta with the VERA family identity: uppercase product name,
  adaptive VERA mark, digital-sovereignty footer, MediaFranca authorship,
  license, releases, CI, community, and repository activity.

### Español

- Alinea VERA Conecta con la identidad de la familia VERA: nombre del producto
  en altas, isotipo adaptable, pie de soberanía digital, autoría de
  MediaFranca, licencia, releases, CI, comunidad y actividad del repositorio.

## [0.2.0] — 2026-11-29

### English

- Makes English the repository's primary language while preserving maintained
  Spanish entry points and the living Spanish source at vera.mediafranca.net.
- Publishes the MediaFranca initiative, related repositories, contribution
  paths, community links, and GitHub status badges.
- Makes roadmap milestones independent from version numbers: every integrated
  advancement increments SemVer without reserving releases in advance.

### Español

- Deja el inglés como idioma principal del repositorio, conserva accesos
  mantenidos en español y reconoce la fuente viva en vera.mediafranca.net.
- Publica la iniciativa MediaFranca, los repositorios relacionados, las vías de
  contribución, la comunidad y los badges de estado de GitHub.
- Separa los hitos del roadmap de los números de versión: cada avance integrado
  incrementa SemVer sin reservar releases por anticipado.

## [0.1.1] — 2026-11-29

### Español

- Explica las dos formas de participar: usar el servicio publicado y contribuir
  desde una copia viva del repositorio.
- Añade guías de contribución ES/EN, vínculos entre Vera, Vera Conecta y Vera
  Clip, y la comunidad de discusión pública.
- Declara que la documentación pública española es la fuente original y más
  actualizada; las traducciones inglesas amplían acceso y enlazan de vuelta.

### English

- Explains both participation paths: using the published service and
  contributing from a live source checkout.
- Adds ES/EN contribution guides, links among Vera, Vera Conecta, and Vera Clip,
  and the public discussion community.
- Declares Spanish public documentation the original and most current source;
  English translations broaden access and link back.

## [0.1.0] — 2026-11-29

### Español

- Establece el primer corte SemVer gobernado de Vera Conecta.
- Documenta el roadmap verificable M0–M5 y separa capacidad parcial de
  disponibilidad general.
- Hace bilingüe el landing público mediante negociación `Accept-Language` y
  selección explícita `?lang=es|en`.
- Expone la versión en `/health` sin revelar estado de instalaciones.
- Fija español como fuente documental canónica y exige enlace recíproco al
  inglés para toda documentación nueva o modificada.

### English

- Establishes Vera Conecta's first governed SemVer baseline.
- Documents the verifiable M0–M5 roadmap and separates partial capability from
  general availability.
- Makes the public landing bilingual through `Accept-Language` negotiation and
  explicit `?lang=es|en` selection.
- Exposes the version through `/health` without revealing installation state.
- Sets Spanish as the canonical documentation source and requires reciprocal
  English links for every new or changed document.
