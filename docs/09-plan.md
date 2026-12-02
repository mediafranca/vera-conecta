# Plan de implementación

[English](en/09-roadmap.md)

## Corte verificable · 29 de noviembre de 2026

| Hito | Estado | Evidencia disponible | Falta para cerrarlo |
|---|---|---|---|
| **M0** | contrato utilizable, preguntas abiertas | seis specs Allium, tres ADR y contrato de privacidad | resolver compatibilidad objetivo y convertir las preguntas restantes en decisiones o pruebas |
| **M1** | cerrado y superado | producción y staging activos; enlace hibernable; aislamiento de dos instalaciones; 64 pruebas del relay | conservar su recorrido como prueba de regresión |
| **M2** | parcial en producción | bearer por cliente, scopes, revocación, POST y DELETE, conector Desktop y lectura real con dos instalaciones efímeras | GET/SSE y fragmentación reales; instalación persistente de otra persona; matriz Inspector, Hermes y clientes finales |
| **M3** | parcial en tests | traducción remoto→credencial local, clasificación conservadora, resultado incierto y no-reintento de escrituras entregadas | escritura extremo a extremo con cortes de red, revisión/diff y atribución comprobada en una instalación persistente |
| **M4** | recorrido implementado y probado localmente; despliegue pendiente | `/mcp` universal, discovery, PKCE, consentimiento en Vera Desktop mediante `vera://`, refresh, revocación lógica y aislamiento entre instalaciones | KV productivo, despliegue, prueba real en ChatGPT y Claude, auditoría y beta |

«Parcial» significa que existe código o evidencia acotada; no declara el hito
disponible para uso general. El número de pruebas fija este corte y debe
actualizarse junto con el resultado real de `npm test`.

## M0 — especificación

- resolver las preguntas del brief;
- escribir y validar las cinco specs Allium;
- convertir invariantes en obligaciones de prueba;
- definir compatibilidad MCP objetivo.

Salida: specs sin errores y decisiones abiertas explícitas.

## M1 — walking skeleton sin datos reales

- Worker, Durable Object SQLite y WebSocket hibernable;
- conector de prueba, no integrado en Vera;
- `/health`, enlace, request/response correlacionados;
- staging en `workers.dev`;
- pruebas de dos instalaciones para impedir cruces.

Salida: un eco autenticado extremo a extremo, no MCP productivo.

## M2 — MCP sólo lectura

- Streamable HTTP;
- bearer piloto, scopes y revocación;
- conector Desktop contra MCP local — primer recorrido real de catálogo y
  `vera_buscar` probado localmente; supervisor de inicio, apagado y reconexión
  incorporado al ciclo de vida efectivo de la app;
- interfaz Desktop para autorizar, copiar, listar y revocar clientes remotos;
- bearer manual durable y revocable para clientes sin refresco automático;
- errores offline, timeout, límites y streaming;
- MCP Inspector + Hermes.

Salida: lectura real con identidad Vera separada y sin contenido en logs.

## M3 — escritura gobernada

- mapeo remoto→credencial local;
- `originId`, resultado incierto y no-reintento;
- diff/revisión según políticas de Vera;
- pruebas de corte de red en cada frontera.

Salida: escritura atribuida, revocable e idempotente.

## M4 — OAuth y beta externa

- OAuth 2.1 mediante `@cloudflare/workers-oauth-provider`, con PKCE,
  descubrimiento MCP, audiencia por instalación, expiración y refresh;
- consentimiento solicitado por navegador y resuelto en Vera Desktop, sin
  cuenta MediaFranca;
- interfaz “Conectar una IA”;
- Workers Paid, dominio y observabilidad filtrada;
- auditoría de seguridad, privacidad y aislamiento;
- runbooks y rollback.

Salida: beta limitada con participantes reales.

El primer corte de M4 solicita lectura y escritura porque el oficio bibliotecario
publicable incluye ambas; Vera local conserva la autoridad final y puede
conceder menos. La entrada universal nunca selecciona una instalación por una
etiqueta mutable ni convierte la identidad OAuth en autoridad sobre el corpus.

## M5 — avisos federados opcionales

- esperar el POC directo `Vera personal → HTTPS → Vera colectiva` de Acrux;
- transportar sólo aviso, cursor o referencia a una contribución canónica;
- conservar contenido, revisión, conflicto y decisión editorial en las Veras;
- fijar retención y cifrado antes de admitir cualquier cola temporal.

Salida: una Vera detrás de NAT descubre trabajo pendiente sin que Conecta se
convierta en memoria, autoridad colectiva ni almacén de contribuciones.

M5 no bloquea M2–M4 y no comienza hasta que el recorrido HTTPS directo sea
observable, reversible y suficiente por sí mismo.

## Definition of done por cambio

- comportamiento cubierto por Allium y tests;
- no amplía datos persistidos sin decisión de privacidad;
- prueba multi-instalación;
- prueba de revocación y desconexión;
- typecheck, tests y dry-run de Wrangler;
- documentación y amenaza actualizadas;
- despliegue reversible.
