[English](CONTRIBUTING.md)

# Contribuir a Vera Conecta

Vera Conecta protege el acceso remoto a una memoria soberana. Una contribución
mejora transporte, seguridad o comprensión sin convertir el relay en dueño del
corpus, identidad central ni almacenamiento de contenido.

## Dos formas de colaborar

1. **Usar la versión publicada.** Instala Vera Desktop, usa Conecta en trabajo
   real y participa en [Discussions](https://github.com/mediafranca/vera-conecta/discussions).
   Un defecto reproducible va a Issues; una pregunta o experiencia todavía
   abierta, a Discussions.
2. **Trabajar desde el código.** Clona el repositorio, instala dependencias,
   ejecuta el Worker local, crea una rama y abre un PR a `main`.

```sh
git clone https://github.com/mediafranca/vera-conecta.git
cd vera-conecta
npm ci
npm run check
npm run dev
```

## Regla de cada avance

- una rama breve y un asunto;
- contrato o spec antes que conducta nueva;
- aislamiento probado entre dos instalaciones cuando una solicitud toca datos;
- ningún payload, secreto, título, bloque o adjunto en logs o almacenamiento;
- incremento SemVer y entrada ES/EN en `CHANGELOG.md`;
- documentación del repositorio primero en inglés y acceso mantenido en español;
- documentación viva del producto en español actualizada en vera.mediafranca.net;
- `npm run check` verde antes del push.

Los cambios de protocolo deben coordinar su prueba con
[`mediafranca/vera`](https://github.com/mediafranca/vera). Los cambios de captura
deben probar también
[`mediafranca/vera-clip`](https://github.com/mediafranca/vera-clip). Un test en
un solo extremo no declara compatible el recorrido.

## Pull request

El PR explica qué garantía preserva, qué se verificó de extremo a extremo, qué
incremento SemVer contiene y qué quedó fuera. No se despliega producción, crea
infraestructura Cloudflare, carga secretos ni cambia DNS desde un PR sin
autorización explícita.

La discusión es bienvenida; la vaguedad no se fusiona. Una propuesta temprana
puede madurar públicamente antes de convertirse en tarea.
