<p align="center">
  <img src="docs/assets/vera-mark.svg" width="100" alt="Isotipo de VERA">
</p>

# VERA Conecta

*[English](README.md) · Español*

VERA Conecta es el puente comunitario entre una instalación local de
[VERA](https://github.com/mediafranca/vera) y una inteligencia artificial que
vive en Internet. VERA Desktop abre una conexión saliente hacia un relay
compartido de MediaFranca; la persona no instala Cloudflare, no compra un
dominio, no abre puertos y no publica su biblioteca.

> La documentación canónica para personas está publicada en
> [VERA Conecta](https://vera.mediafranca.net/vera-conecta/). Este repositorio
> conserva el contrato técnico, la guía operativa y el estado comprobable de la
> implementación.

La documentación pública en español es la fuente original y se mantiene como
la versión más actualizada en [vera.mediafranca.net](https://vera.mediafranca.net/vera-conecta/).
La documentación inglesa amplía el acceso internacional y siempre enlaza de
vuelta a esa fuente.

## Qué es cada pieza

| Nombre | Responsabilidad |
|---|---|
| **VERA** | Producto, biblioteca, autoridad, procedencia y políticas |
| **Puerta MCP de VERA** | Capacidad nativa que publica herramientas y aplica permisos dentro de cada VERA |
| **VERA Desktop** | Aplicación y host local; custodia secretos del sistema operativo |
| **Conector de Conecta** | Componente de Desktop que mantiene el enlace saliente y traduce identidades remotas |
| **VERA Conecta** | Servicio compartido que transporta solicitudes sin persistir el grafo |
| **Plugin de VERA** | Paquete de catálogo que presenta VERA y enseña sus recorridos de conexión |
| **Cliente de IA** | Participante externo con identidad, alcances y revocación propios |

Los catálogos publican **VERA**. Conecta es la infraestructura remota que vuelve
alcanzable su puerta MCP; no es otra biblioteca ni el dueño de sus herramientas.

```mermaid
flowchart LR
    IA[ChatGPT, Claude u otro cliente MCP]
    Relay[conecta.mediafranca.net<br/>relay compartido]
    Desktop[VERA Desktop<br/>conector local]
    Grafo[(VERA local<br/>grafo soberano)]

    IA -->|HTTPS + credencial revocable| Relay
    Desktop -->|WebSocket saliente| Relay
    Desktop -->|MCP en loopback| Grafo
```

El relay transporta solicitudes mientras VERA está conectada. No aloja una
copia del grafo, no recibe las claves de OpenAI o Anthropic y no compra
inferencia. La suscripción y la conversación siguen perteneciendo al cliente de
IA; la memoria, la autoridad y la procedencia permanecen en VERA.

## Para quién es cada documento

- **Personas usuarias:** [guía de uso y conexión de una IA](docs/11-guia-de-uso.md).
- **Operadores de MediaFranca o de una instancia propia:**
  [despliegue del servicio](docs/12-despliegue-del-servicio.md).
- **Desarrollo y revisión de seguridad:** [índice técnico](#documentación-técnica),
  specs Allium y ADR.
- **Explicación pública y filosofía:**
  [página canónica en VERA](https://vera.mediafranca.net/vera-conecta/).

## Dos maneras de participar

### Usar la versión publicada

La vía simple es instalar VERA Desktop, activar Conecta y usar el servicio
comunitario. No hace falta clonar ni compilar nada. Esta comunidad contribuye
usando el sistema para fines reales, describiendo fricciones, contrastando sus
promesas y abriendo conversaciones o reportes reproducibles.

### Trabajar con una copia viva

Quien quiera adaptar o desarrollar el sistema clona el repositorio, ejecuta el
Worker localmente, crea una rama breve y propone un pull request. Ésta es la vía
ideal para código, specs, documentación, traducciones y pruebas. Una adaptación
local puede explorar; un cambio que aspire a volver al proyecto debe preservar
el contrato, incrementar SemVer y pasar los gates comunes.

Las preguntas y propuestas tempranas viven en
[GitHub Discussions](https://github.com/mediafranca/vera-conecta/discussions);
los defectos reproducibles y tareas acotadas, en
[Issues](https://github.com/mediafranca/vera-conecta/issues); la forma completa
de trabajo está en [CONTRIBUTING.es.md](CONTRIBUTING.es.md).

## Decisión de producto

El camino predeterminado será el relay compartido de la comunidad en
`conecta.mediafranca.net`. Cada VERA Desktop se enlaza con él por una conexión
saliente. El autoalojamiento seguirá siendo posible para quien lo necesite, pero
no será un requisito ni la experiencia inicial.

La URL ubica una instalación; nunca autoriza por sí sola. Cada IA recibe su
propia identidad, alcances y credencial. La persona puede revocar un cliente sin
desconectar los demás.

## Estado comprobado

El relay opera en producción en
[`https://conecta.mediafranca.net`](https://conecta.mediafranca.net); su
`/health` responde con el protocolo 1. El staging permanece separado en
`https://vera-conecta-staging.mediafranca.workers.dev`.

- emparejamiento de una instalación y WebSocket saliente hibernable;
- endpoint MCP remoto por instalación;
- concesiones separadas por cliente, con lectura, escritura y borrado;
- bearer manual de 90 días, mostrado una sola vez y revocable;
- interfaz Desktop para activar Conecta, autorizar, listar y revocar clientes;
- paso extremo a extremo cliente → relay → Desktop → MCP local → VERA;
- canal estrecho para VERA Clip, separado del acceso MCP general;
- OAuth 2.1 con discovery, registro dinámico, PKCE, access/refresh tokens y
  consentimiento visible dentro de VERA Desktop;
- suite completa del relay y empaquetado de VERA Desktop verificados.

El recorrido productivo se verificó con dos instalaciones VERA efímeras:
emparejamiento, WebSocket saliente, lectura MCP real, aislamiento, revocación,
desconexión y reconexión. El corpus permaneció local y las instalaciones de
prueba fueron revocadas.

OAuth 2.1, PKCE y el consentimiento dentro de VERA Desktop están desplegados.
El recorrido productivo se verificó con registro dinámico, aprobación local,
access/refresh tokens, una solicitud MCP real y revocación. Falta probar cada
cliente alojado y catálogo en su interfaz real; un recorrido sintético no
sustituye esas revisiones.

El estado y la evidencia de cada hito están separados en el
[plan de implementación](docs/09-plan.md): una capacidad parcial en tests no se
presenta como terminada ni como disponible para uso general.

La entrada recomendada es `https://conecta.mediafranca.net/mcp`: OAuth selecciona
la VERA autorizada sin copiar secretos. La ruta individual
`https://conecta.mediafranca.net/v/<id>/mcp` con bearer se conserva como fallback
deprecado para clientes que todavía no completan OAuth.

### Compatibilidad

- **Claude Code:** la CLI admite MCP remoto y OAuth; la guía incluye los
  comandos de alta y login.
- **Codex CLI:** la CLI admite Streamable HTTP, DCR y login OAuth; la guía
  incluye el comando reproducible.
- **ChatGPT, Claude alojado y otros catálogos:** la infraestructura está lista;
  falta validar y publicar el paquete en cada producto real.
- **Clientes sin OAuth:** pueden usar temporalmente el bearer heredado por
  instalación, con revocación desde VERA Desktop.

## Principios

1. La biblioteca permanece local y bajo autoridad de VERA.
2. VERA inicia la conexión; nunca se abre un puerto doméstico.
3. El relay minimiza metadatos y no persiste páginas, bloques, prompts ni
   respuestas MCP.
4. Cloudflare sí forma parte del trayecto y termina TLS: la promesa es
   minimización y no persistencia, no invisibilidad criptográfica del relay.
5. Una credencial por cliente permite atribuir y revocar sin compartir secretos.
6. Una operación incierta nunca se confirma como si hubiera terminado bien.

## Documentación técnica

1. [Alcance y producto](docs/01-producto.md) · [English](docs/en/01-product.md)
2. [Modelo de dominio y recorridos](docs/02-dominio-y-recorridos.md) · [English](docs/en/02-domain-and-journeys.md)
3. [Arquitectura](docs/03-arquitectura.md) · [English](docs/en/03-architecture.md)
4. [Contratos de transporte](docs/04-protocolo.md) · [English](docs/en/04-transport-contracts.md)
5. [Seguridad y privacidad](docs/05-seguridad-y-privacidad.md) · [English](docs/en/05-security-and-privacy.md)
6. [Cloudflare y despliegue](docs/06-cloudflare.md) · [English](docs/en/06-cloudflare.md)
7. [Operación](docs/07-operacion.md) · [English](docs/en/07-operations.md)
8. [Brief para Allium](docs/08-allium-brief.md) · [English](docs/en/08-allium-brief.md)
9. [Plan de implementación](docs/09-plan.md) · [English](docs/en/09-roadmap.md)
10. [Fuentes técnicas](docs/10-fuentes.md) · [English](docs/en/10-sources.md)
11. [Guía de uso](docs/11-guia-de-uso.md) · [English](docs/en/11-usage-guide.md)
12. [Despliegue del servicio](docs/12-despliegue-del-servicio.md) · [English](docs/en/12-service-deployment.md)
13. [ADR 0003 — autorización sin cuenta MediaFranca](docs/decisions/0003-autorizacion-sin-cuenta-mediafranca.md) · [English](docs/en/decisions/0003-oauth-without-mediafranca-account.md)
14. [Publicación de VERA en catálogos](docs/13-publicacion-en-catalogos.md) · [English](docs/en/13-catalog-publication.md)
15. [Internacionalización](docs/i18n.md) · [English](docs/en/i18n.md)
16. [Versionado](VERSIONING.es.md) · [English](VERSIONING.md)

## Proyectos relacionados

- [**VERA**](https://github.com/mediafranca/vera) gobierna el corpus, la
  identidad, la procedencia y las operaciones locales.
- [**VERA Conecta**](https://github.com/mediafranca/vera-conecta) transporta
  solicitudes autorizadas sin alojar el grafo.
- [**VERA Clip**](https://github.com/mediafranca/vera-clip) captura selecciones
  y artículos con una capacidad estrecha y revocable.

Los tres repositorios comparten una frontera: ninguna comodidad de red puede
convertirse en autoridad sobre la memoria. Sus contratos, versiones y pruebas
evolucionan por separado, pero una integración se declara compatible sólo
cuando el recorrido entre repositorios funciona extremo a extremo.

## Desarrollo

```sh
npm install
npm run check
npm run dev
```

No ejecutar `npm run deploy:production` ni asociar el dominio sin revisión de
seguridad y autorización explícita. Los secretos se cargan mediante Wrangler;
nunca se escriben en Git, ejemplos, issues o logs.

## Licencia

VERA Conecta se publica bajo [GNU AGPL-3.0-only](LICENSE), coherente con VERA y
VERA Clip.

<p align="center">
  <img src="docs/assets/raised-fist.svg" width="104" alt="Puño alzado">
</p>

<p align="center"><strong>Soberanía digital</strong></p>

<p align="center">
  <small>Puño alzado: Eugenio Hansen, OFS — trabajo propio,
  <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>, vía
  <a href="https://commons.wikimedia.org/w/index.php?curid=65787095">Wikimedia Commons</a>.</small>
</p>

<div align="center">
  <img src="https://raw.githubusercontent.com/mediafranca/mediafranca.github.io/refs/heads/main/assets/logo/mf.svg" width="72" alt="MediaFranca">
  <p>
    <a href="https://github.com/mediafranca/vera">VERA</a> ·
    <a href="https://github.com/mediafranca/vera-conecta">VERA Conecta</a> ·
    <a href="https://github.com/mediafranca/vera-clip">VERA Clip</a>
  </p>
  <p>Tres repositorios, una iniciativa de <a href="https://mediafranca.net/">MediaFranca</a>.</p>
  <p>
    <a href="https://github.com/mediafranca/vera-conecta/actions/workflows/ci.yml"><img src="https://github.com/mediafranca/vera-conecta/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
    <a href="https://github.com/mediafranca/vera-conecta/releases"><img src="https://img.shields.io/github/v/release/mediafranca/vera-conecta?include_prereleases" alt="GitHub release"></a>
    <a href="LICENSE"><img src="https://img.shields.io/github/license/mediafranca/vera-conecta" alt="Licencia"></a>
    <a href="https://github.com/mediafranca/vera-conecta/discussions"><img src="https://img.shields.io/github/discussions/mediafranca/vera-conecta" alt="Discusiones"></a>
    <a href="https://github.com/mediafranca/vera-conecta/issues"><img src="https://img.shields.io/github/issues/mediafranca/vera-conecta" alt="Issues abiertos"></a>
    <a href="https://github.com/mediafranca/vera-conecta/commits/main"><img src="https://img.shields.io/github/last-commit/mediafranca/vera-conecta" alt="Último commit"></a>
  </p>
</div>
