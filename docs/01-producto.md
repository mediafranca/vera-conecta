# Alcance y producto

[English](en/01-product.md)

## En una frase

Vera Conecta permite que clientes remotos autorizados —agentes MCP o
aplicaciones estrechas como Vera Clip— lleguen a una instalación local de Vera
mediante una conexión saliente que Vera mantiene hacia un relay administrado
por MediaFranca.

## Frontera nominal

- **Vera** es el producto, la biblioteca y la autoridad.
- **Puerta MCP de Vera** es una capacidad nativa de esa biblioteca.
- **Vera Desktop** aloja Vera y custodia los secretos locales.
- **Conector de Conecta** vive en Desktop y abre el enlace saliente.
- **Vera Conecta** es el relay compartido; transporta y limita solicitudes.
- **Plugin de Vera** es el artefacto que los catálogos distribuyen.

El acceso remoto recorre `cliente de IA → Vera Conecta → conector de Conecta →
puerta MCP de Vera → corpus`. Ningún tramo convierte al relay en dueño de las
herramientas, la memoria o las decisiones de Vera.

## Experiencia predeterminada

`conecta.mediafranca.net` será un servicio compartido de la comunidad y la
opción inicial de Vera Desktop. La persona activa Conecta desde Vera, autoriza
una IA y recibe la información necesaria para ese cliente. No crea una cuenta
Cloudflare, no administra DNS y no ejecuta instrucciones de terminal.

El autoalojamiento sigue siendo una posibilidad soberana y documentada, no una
precondición para usar el producto. Una instancia autoalojada conserva el mismo
contrato de red, permisos y revocación que el servicio compartido.

## Problema

ChatGPT, Claude y otros clientes ejecutados en la nube no pueden llamar al
`localhost` de una persona detrás de NAT. Pedir a cada persona una IP pública,
Tailscale, terminal, certificado o túnel propio contradice la experiencia de
Vera. Vera Conecta ofrece una puerta pública estable sin publicar toda Vera.

## Incluye

- registro y emparejamiento de una instalación Vera Desktop;
- ID público opaco de instalación;
- canal saliente persistente entre Desktop y el relay;
- endpoint MCP remoto por instalación para el piloto manual;
- canal HTTP de captura para Vera Clip, separado del acceso MCP genérico;
- credenciales separadas por cliente, revocables y con alcances;
- transporte de solicitudes/respuestas MCP sin persistir su contenido;
- estado visible: conectada, desconectada, degradada o revocada;
- límites, auditoría operacional sin contenido y recuperación de conexión;
- OAuth 2.1 para el producto abierto a terceros.

## Canales del producto

1. **MCP general:** piloto productivo por instalación para clientes remotos con
   una concesión propia.
2. **Captura estrecha:** ingreso de Vera Clip con alcance `capture`, sin heredar
   lectura ni escritura general.
3. **Avisos federados:** capacidad futura y opcional, posterior al POC directo
   de Acrux. Transportará señales o cursores; no alojará contribuciones ni hará
   de Conecta la autoridad de una Vera colectiva.

La publicación en catálogos añade una entrada universal `/mcp`: OAuth identifica
a la persona y crea una concesión ligada a la Vera que elija. La ruta por
instalación se conserva para compatibilidad y autoalojamiento, pero no es la
identidad principal del producto publicable.

## Excluye

- alojar el grafo o una réplica de Vera;
- alojar OpenClaw, Hermes, modelos o conversaciones;
- publicar la interfaz humana privada de Vera;
- sincronizar dos instalaciones Vera;
- editar el grafo por una ruta distinta de las operaciones canónicas de Vera;
- convertir el relay en una API general para cualquier aplicación;
- garantizar compatibilidad MCP con una aplicación que no admita MCP remoto;
- pagos, planes comerciales y administración multi-organización en el MVP.

## Principios no negociables

1. **La URL ubica; una credencial autoriza.** Conocer el ID público no concede
   acceso.
2. **Vera inicia la conexión.** Nunca se abre un puerto doméstico.
3. **El relay no es memoria.** El contenido vive sólo durante el tránsito.
4. **Una identidad por cliente.** Revocar Claude no desconecta ChatGPT.
5. **La autoridad final vive en Vera.** El conector local traduce una identidad
   remota a una credencial Vera de alcance igual o menor.
6. **Apagado significa cerrado.** Con Vera Desktop desconectada no existe una
   copia servible del grafo.
7. **El fallo es explícito.** Nunca se confirma una escritura cuyo resultado sea
   incierto.
8. **El camino simple es el comunitario.** La infraestructura compartida no
   convierte a MediaFranca en custodio del grafo ni de las claves del proveedor.

## Éxito del piloto

Una persona no técnica instala Vera, activa “Conectar una IA”, copia o autoriza
una URL en un cliente compatible, verifica la identidad del agente, consulta su
memoria y revoca el acceso sin terminal. Ningún contenido queda en logs o
almacenamiento del relay.
