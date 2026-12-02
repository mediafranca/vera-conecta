# Guía de uso

[English](en/11-usage-guide.md)

VERA Conecta permite que un cliente MCP remoto llegue a una VERA local sin
abrir puertos ni alojar el corpus en la nube. La entrada recomendada es
`https://conecta.mediafranca.net/mcp`.

El cliente descubre OAuth 2.1, abre el consentimiento en VERA Desktop y recibe
una credencial revocable. No se copian secretos ni se edita JSON cuando el
cliente admite OAuth.

## Qué necesitas

- VERA Desktop 0.10.20 o posterior;
- VERA Conecta activo y **conectado** en la página MCP;
- un cliente compatible con MCP remoto Streamable HTTP y OAuth;
- Internet mientras el cliente necesite alcanzar la biblioteca.

No necesitas cuenta Cloudflare, dominio, IP pública, Tailscale ni clave API de
OpenAI, Anthropic u otro proveedor.

## Recorrido recomendado

1. Abre la página **MCP** en VERA Desktop.
2. Activa **VERA Conecta** y espera el estado **conectado**.
3. Añade la URL universal al cliente.
4. El navegador abre VERA Desktop mediante `vera://`. Revisa el cliente, la
   VERA de destino y los alcances solicitados.
5. Aprueba o rechaza localmente. Cada cliente obtiene una identidad separada.
6. Ejecuta `vera_quien_soy` y comprueba identidad y alcances antes de leer o
   escribir.
7. Revoca el cliente desde VERA cuando deje de ser necesario.

## Claude Code (Anthropic)

```sh
claude mcp add --transport http --scope user vera \
  https://conecta.mediafranca.net/mcp
claude mcp login vera
```

## Codex CLI (OpenAI)

```sh
codex mcp add vera \
  --url https://conecta.mediafranca.net/mcp \
  --oauth-client-registration dcr \
  --oauth-resource https://conecta.mediafranca.net/mcp
```

Si el navegador no se abre, ejecuta
`codex mcp login vera --oauth-client-registration dcr`.

Estos comandos fueron contrastados con las CLI instaladas. La compatibilidad
de un producto alojado o catálogo se prueba por separado: compartir el estándar
MCP no demuestra que su interfaz complete la misma ceremonia OAuth.

## Escenarios

- **Agente alojado o catálogo.** Instala el plugin o conector de VERA y autoriza
  en el navegador. El paquete canónico vive en
  `mediafranca/vera/packages/agent-plugin`; cada catálogo exige su propia
  revisión y publicación.
- **Agente en el mismo equipo.** Usa directamente la puerta MCP local de VERA.
  Conecta es innecesario cuando cliente y biblioteca ya comparten el equipo o
  una red privada gobernada.
- **Cliente sin OAuth.** La ruta `/v/<id-publico>/mcp` con bearer manual se
  conserva temporalmente como fallback deprecado. La credencial dura hasta 90
  días y puede revocarse desde VERA Desktop.

## Alcances

- **Lectura:** buscar, recorrer y consultar el corpus.
- **Escritura:** ejecutar operaciones según las reglas y cercos de VERA.
- **Descarte de lo propio:** retirar contenido creado por esa identidad cuando
  la herramienta y la credencial local lo permitan.

La credencial local y sus alcances mandan; el nombre que declara la IA no
autoriza nada. VERA registra la procedencia de cada operación.

## Desconexión, privacidad e incidentes

El relay no conserva una copia utilizable de la biblioteca. Si VERA Desktop se
desconecta, el cliente recibe un error explícito. Una escritura incierta nunca
se presenta como exitosa.

El contenido cruza TLS y pasa transitoriamente por Cloudflare y el relay.
Conecta no lo persiste ni lo incorpora a logs de aplicación, pero no ofrece
cifrado de extremo a extremo invisible al operador. También rigen las
condiciones del proveedor de IA elegido.

Revoca accesos desde la página MCP. Si varios son desconocidos, revoca cada uno
y cierra VERA Desktop para cortar temporalmente el enlace. Revisa la
procedencia antes de repetir una operación que pudo terminar en estado incierto.
