# Publicación de Vera en catálogos

[English](en/13-catalog-publication.md)

## Identidad publicable

La ficha se llama **Vera**. Vera Conecta es el transporte remoto que permite que
un cliente alojado llegue a la puerta MCP de una Vera local mientras Vera
Desktop está conectada. El catálogo no instala otra memoria ni aloja una copia
del corpus.

```mermaid
flowchart LR
    Catalogo[Plugin o conector de Vera]
    IA[Cliente de IA]
    Relay[Vera Conecta\nrelay compartido]
    Connector[Conector de Conecta\nen Vera Desktop]
    MCP[Puerta MCP de Vera]
    Corpus[(Corpus local)]

    Catalogo --> IA
    IA -->|HTTPS + OAuth| Relay
    Relay -->|solicitud autorizada| Connector
    Connector -->|loopback + identidad local| MCP
    MCP --> Corpus
```

## Frontera entre repositorios

`mediafranca/vera` conserva `packages/agent-plugin`: manifiestos, iconos, skill,
casos de revisión y metadatos del MCP Registry. Esa fuente evoluciona junto al
catálogo real de herramientas y sus schemas.

`mediafranca/vera-conecta` conserva Worker, Durable Objects, OAuth, protocolo,
privacidad, despliegue y compatibilidad del relay. Ningún ZIP de catálogo mezcla
código del Worker, secretos de Wrangler o configuración de una instalación.

## Estado por capa

| Capa | Implementado | Puerta siguiente | Exigencia de catálogo |
|---|---|---|---|
| Vera | herramientas MCP gobernadas y anotaciones base | auditar operaciones mixtas | títulos, schemas y efectos exactos por herramienta |
| Vera Desktop | enlace saliente, custodia segura, clientes, revocación y decisión OAuth mediante enlace `vera://` | probar el paquete instalado | conexión y revocación comprensibles |
| Vera Conecta | relay por instalación, bearer legado, `/mcp` universal, discovery, PKCE, refresh y aislamiento | desplegar y probar clientes reales | HTTPS estable, discovery, PKCE y scopes |
| Plugin de Vera | paquete, skill y MCP universal | iconos, demo y validación contra endpoint real | ZIP/repo, legales, soporte y evidencia |

## Endpoint universal

La ficha común usa `https://conecta.mediafranca.net/mcp`. Cuando una solicitud
no está autenticada, ese recurso anuncia los metadatos OAuth. El consentimiento
muestra la Vera que recibirá el acceso y los alcances solicitados; el token
resultante queda ligado a esa instalación. Si Desktop está cerrado, el relay no
tiene una copia remota que servir.

La ruta `https://conecta.mediafranca.net/v/<id>/mcp` permanece como piloto
manual, compatibilidad y autoalojamiento. No es la identidad principal del
catálogo y un bearer fijo no es la ceremonia pública de incorporación.

## Proyecciones

- **MCP Registry:** `net.mediafranca/vera`, remoto Streamable HTTP universal.
- **OpenAI:** plugin portable con MCP, OAuth, skill de incorporación, cinco
  casos positivos, tres negativos, iconos y video de revisión.
- **Claude:** enviar por separado el conector remoto y el plugin GitHub; la
  skill enseña identidad, alcances, procedencia y revocación.
- **Google Connected Apps:** una sola URL MCP, icono 512 px, descripción breve,
  capacidades, prompts, dominio verificado y cuenta de revisión no personal.

## Puertas antes de enviar

1. Desplegar `/mcp`, OAuth, PKCE, discovery y selección explícita de Vera.
2. Probar dos instalaciones, revocación, desconexión y expiración/refresh.
3. Ejecutar el recorrido real en ChatGPT y Claude; uno no prueba al otro.
4. Habilitar escritura sólo después; entonces probar resultado incierto y
   no-reintento ante cortes de red.
5. Mantener una Vera de demostración con datos sintéticos y reinicio controlado.
6. Auditar herramientas y separar lectura, escritura y descarte cuando se
   mezclen en una misma superficie.
7. Publicar y revisar producto, soporte, privacidad y términos.
8. Validar el paquete de `mediafranca/vera` y grabar el recorrido de revisión.
9. Publicar MCP Registry antes de proyectar el mismo contrato a cada catálogo.

Una validación estática no cuenta como servicio publicable. El primer cierre
exige que un cliente del catálogo complete OAuth, ejecute `vera_quien_soy` y
`vera_buscar`, revoque su acceso y quede aislado de otra Vera. La escritura tiene
su propio cierre posterior con fixture sintética, atribución y corte de red.
