import { localeFrom, type Locale } from "./i18n";
import { VERSION } from "./version";

type Copy = {
  description: string;
  ogDescription: string;
  lead: string;
  productionStatus: string;
  stagingStatus: string;
  productionDetail: string;
  stagingDetail: string;
  statusLabel: string;
  howTitle: string;
  howBody: string;
  localTitle: string;
  localBody: string;
  authorityTitle: string;
  authorityBody: string;
  about: string;
  code: string;
  project: string;
  language: string;
  languageTarget: Locale;
  version: string;
};

const COPY: Record<Locale, Copy> = {
  es: {
    description: "Vera Conecta transporta solicitudes autorizadas desde clientes de IA hacia una Vera que permanece en el equipo de su propietaria.",
    ogDescription: "El relay compartido que vuelve alcanzable una Vera local sin alojar su biblioteca.",
    lead: "Un puente opcional entre una Vera que permanece en tu equipo y los clientes MCP que viven en Internet.",
    productionStatus: "Servicio comunitario disponible",
    stagingStatus: "Entorno de prueba activo",
    productionDetail: "Este origen enlaza instalaciones Vera con clientes MCP autorizados por sus propietarias.",
    stagingDetail: "Este origen verifica el servicio antes de su publicación. No debe usarse todavía con bibliotecas reales.",
    statusLabel: "Estado del servicio",
    howTitle: "Cómo funciona",
    howBody: "Vera Desktop abre una conexión saliente cifrada. No exige IP pública, puertos abiertos ni una cuenta de Cloudflare por persona.",
    localTitle: "Qué permanece local",
    localBody: "El corpus, sus objetos, su historia y las claves de los modelos permanecen en la Vera de su propietaria. El relay no los almacena.",
    authorityTitle: "La URL no autoriza",
    authorityBody: "Cada cliente necesita una credencial separada y revocable. Conocer la dirección pública de una instalación no permite leerla ni modificarla.",
    about: "Acerca de Vera Conecta",
    code: "Código y especificaciones",
    project: "Proyecto Vera",
    language: "English",
    languageTarget: "en",
    version: "Versión",
  },
  en: {
    description: "Vera Conecta carries authorized requests from AI clients to a Vera that remains on its owner's computer.",
    ogDescription: "The shared relay that makes a local Vera reachable without hosting its library.",
    lead: "An optional bridge between a Vera that remains on your computer and MCP clients that live on the Internet.",
    productionStatus: "Community service available",
    stagingStatus: "Test environment active",
    productionDetail: "This origin links Vera installations with MCP clients authorized by their owners.",
    stagingDetail: "This origin verifies the service before publication. It must not yet be used with real libraries.",
    statusLabel: "Service status",
    howTitle: "How it works",
    howBody: "Vera Desktop opens an encrypted outbound connection. It requires no public IP, open ports, or individual Cloudflare account.",
    localTitle: "What stays local",
    localBody: "The corpus, its objects, its history, and model keys remain in the owner's Vera. The relay does not store them.",
    authorityTitle: "The URL does not authorize",
    authorityBody: "Each client needs a separate, revocable credential. Knowing an installation's public address does not allow anyone to read or modify it.",
    about: "About Vera Conecta",
    code: "Code and specifications",
    project: "Vera project",
    language: "Español",
    languageTarget: "es",
    version: "Version",
  },
};

function page(hostname: string, locale: Locale): string {
  const production = hostname === "conecta.mediafranca.net";
  const copy = COPY[locale];
  const status = production ? copy.productionStatus : copy.stagingStatus;
  const detail = production ? copy.productionDetail : copy.stagingDetail;

  return `<!doctype html>
<html lang="${locale}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<meta name="description" content="${copy.description}">
<meta property="og:title" content="Vera Conecta">
<meta property="og:description" content="${copy.ogDescription}">
<link rel="alternate" hreflang="es" href="/?lang=es">
<link rel="alternate" hreflang="en" href="/?lang=en">
<link rel="alternate" hreflang="x-default" href="/?lang=es">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='14' fill='%23262626'/%3E%3Cpath d='M24.5 27L50 73L75.5 27' fill='none' stroke='%23F1F0EC' stroke-width='3.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3Ccircle cx='24.5' cy='27' r='8' fill='%23F1F0EC'/%3E%3Ccircle cx='50' cy='73' r='8' fill='%23F1F0EC'/%3E%3Ccircle cx='75.5' cy='27' r='8' fill='%23F1F0EC'/%3E%3C/svg%3E">
<title>Vera Conecta</title>
<style>
  :root { color-scheme: light dark; --bg: #e6ebe9; --bg-raised: #e8ebf1; --text: #454f6e; --text-dim: #6b7080; --rule: #d1d1d2; --accent: #a84a0b; font-family: "IBM Plex Sans", system-ui, sans-serif; }
  @media (prefers-color-scheme: dark) { :root { --bg: #2e0024; --bg-raised: #351725; --text: #cde0cf; --text-dim: #a4a696; --rule: #24001c; --accent: #ee895d; } }
  * { box-sizing: border-box; }
  body { margin: 0; background: var(--bg); color: var(--text); font-size: 1rem; line-height: 1.55; }
  main { width: min(100% - 2rem, 62rem); margin: 0 auto; padding: clamp(3rem, 9vw, 8rem) 0 3rem; }
  header { max-width: 49rem; }
  .brand { width: 4rem; height: 4rem; margin-bottom: 1.5rem; border-radius: 0.7rem; }
  h1 { margin: 0 0 1.25rem; font-size: clamp(2.4rem, 8vw, 5.7rem); font-weight: 400; letter-spacing: -0.045em; line-height: 0.95; }
  .lead { max-width: 42rem; margin: 0; font-size: clamp(1.16rem, 2.5vw, 1.5rem); line-height: 1.38; }
  .status { display: grid; grid-template-columns: minmax(10rem, 1fr) 3fr; gap: 1.5rem; margin: clamp(3rem, 7vw, 6rem) 0 0; padding: 1rem 0; border-block: 1px solid var(--rule); background: var(--bg-raised); }
  .status p { margin: 0; padding-inline: 1rem; }
  .status strong { font-weight: 600; }
  .sections { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0; margin-top: 4rem; border-top: 1px solid var(--rule); }
  section { min-width: 0; padding: 1.25rem 1.5rem 2rem 0; border-bottom: 1px solid var(--rule); }
  section + section { padding-left: 1.5rem; border-left: 1px solid var(--rule); }
  h2 { margin: 0 0 1rem; color: var(--text-dim); font-size: 0.78rem; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; }
  p { margin: 0 0 1rem; }
  a { color: var(--accent); text-underline-offset: 0.18em; }
  footer { display: flex; flex-wrap: wrap; gap: 0.75rem 1.5rem; margin-top: 3rem; color: var(--text-dim); font-size: 0.875rem; }
  footer a { color: inherit; }
  @media (max-width: 44rem) { .status { grid-template-columns: 1fr; gap: 0.5rem; } .sections { grid-template-columns: 1fr; } section, section + section { padding: 1.25rem 0; border-left: 0; } }
</style>
</head>
<body>
<main>
  <header>
    <svg class="brand" viewBox="0 0 100 100" role="img" aria-label="Vera"><rect width="100" height="100" rx="14" fill="#262626"/><path d="M24.5 27 L50 73 L75.5 27" fill="none" stroke="#F1F0EC" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="24.5" cy="27" r="8" fill="#F1F0EC"/><circle cx="50" cy="73" r="8" fill="#F1F0EC"/><circle cx="75.5" cy="27" r="8" fill="#F1F0EC"/></svg>
    <h1>Vera Conecta</h1>
    <p class="lead">${copy.lead}</p>
  </header>
  <div class="status" aria-label="${copy.statusLabel}"><p><strong>${status}</strong></p><p>${detail}</p></div>
  <div class="sections">
    <section><h2>${copy.howTitle}</h2><p>${copy.howBody}</p></section>
    <section><h2>${copy.localTitle}</h2><p>${copy.localBody}</p></section>
    <section><h2>${copy.authorityTitle}</h2><p>${copy.authorityBody}</p></section>
  </div>
  <footer>
    <a href="https://vera.mediafranca.net/vera-conecta/">${copy.about}</a>
    <a href="https://github.com/mediafranca/vera-conecta">${copy.code}</a>
    <a href="https://github.com/mediafranca/vera">${copy.project}</a>
    <a href="/?lang=${copy.languageTarget}" hreflang="${copy.languageTarget}">${copy.language}</a>
    <span>${copy.version} ${VERSION}</span>
  </footer>
</main>
</body>
</html>`;
}

export function landingResponse(request: Request): Response {
  const locale = localeFrom(request);
  return new Response(page(new URL(request.url).hostname, locale), {
    status: 200,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "content-language": locale,
      "cache-control": "public, max-age=300",
      vary: "accept-language",
      "content-security-policy": "default-src 'none'; style-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
      "referrer-policy": "no-referrer",
      "x-content-type-options": "nosniff",
      "x-frame-options": "DENY",
    },
  });
}
