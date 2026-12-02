import {
  AuthorizationError,
  CimdFetchError,
  OAuthProvider,
  type OAuthHelpers,
} from "@cloudflare/workers-oauth-provider";
import { InstallationRelay, type Env } from "./installation-relay";
import { landingResponse } from "./landing";
import { localeFrom, localized } from "./i18n";
import { VERSION } from "./version";

export type { Env };
export { InstallationRelay };

const PAIRING_OBJECT_NAME = "pairing";
const ALLOWED_ORIGINS = new Set([
  "https://conecta.mediafranca.net",
  "https://vera-conecta-staging.mediafranca.workers.dev",
  "https://vera-conecta.test",
]);

type OAuthProps = {
  installationId: string;
  principalId: string;
};

type OAuthEnv = Omit<Env, "OAUTH_PROVIDER"> & { OAUTH_PROVIDER: OAuthHelpers };

function json(status: number, body: unknown): Response {
  return Response.json(body, { status, headers: { "cache-control": "no-store" } });
}

function escapeHtml(value: unknown): string {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function consentPage(input: {
  clientName: string;
  clientDomain?: string;
  redirectHost: string;
  scopes: string[];
  handle: string;
  requestId: string;
}): string {
  const scopes = input.scopes.map((scope) => `<li>${escapeHtml(scope)}</li>`).join("");
  const client = input.clientDomain
    ? `${escapeHtml(input.clientName)} · ${escapeHtml(input.clientDomain)}`
    : escapeHtml(input.clientName);
  const deepLink = `vera://conecta/authorize?request=${encodeURIComponent(input.requestId)}`;
  return `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<title>Autorizar VERA</title><style>
:root{color-scheme:light dark;font:16px/1.5 system-ui,sans-serif}body{max-width:42rem;margin:8vh auto;padding:1.5rem}
main{border:1px solid color-mix(in srgb,currentColor 24%,transparent);border-radius:1rem;padding:1.5rem}
a,button{font:inherit}.primary{display:inline-block;padding:.75rem 1rem;border-radius:.6rem;background:#a84a0b;color:white;text-decoration:none}
small{opacity:.72}.error{color:#b42318}</style></head><body><main>
<h1>Conectar ${client} con tu VERA</h1>
<p>La aplicación volverá a <strong>${escapeHtml(input.redirectHost)}</strong> y solicita:</p><ul>${scopes}</ul>
<p><a class="primary" href="${deepLink}">Abrir VERA para decidir</a></p>
<p id="status">Esperando tu decisión en VERA…</p>
<form id="finish" method="post" action="/authorize">
<input type="hidden" name="handle" value="${escapeHtml(input.handle)}">
<input type="hidden" name="request_id" value="${escapeHtml(input.requestId)}">
<input id="decision" type="hidden" name="decision" value="">
</form>
<noscript><p>Abre el enlace anterior y luego recarga esta página.</p></noscript>
<small>VERA conserva la decisión y puede revocar este acceso. Conecta no guarda páginas, bloques ni respuestas.</small>
<script>
const status=document.querySelector('#status'), form=document.querySelector('#finish'), decision=document.querySelector('#decision');
async function check(){try{const r=await fetch('/oauth/requests/${encodeURIComponent(input.requestId)}/status',{cache:'no-store'});if(!r.ok)throw new Error();const x=await r.json();if(x.estado==='aprobada'||x.estado==='denegada'){decision.value=x.estado==='aprobada'?'aprobar':'denegar';form.submit();return}if(x.estado==='caducada'){status.textContent='La solicitud caducó. Vuelve a conectar desde tu agente.';status.className='error';return}}catch{status.textContent='No pudimos comprobar la decisión. Reintentando…'}setTimeout(check,1000)}check();
</script></main></body></html>`;
}

async function pairing(env: Env, request: Request | string): Promise<Response> {
  return env.INSTALLATIONS
    .get(env.INSTALLATIONS.idFromName(PAIRING_OBJECT_NAME))
    .fetch(request);
}

async function authorize(request: Request, env: OAuthEnv): Promise<Response> {
  const oauth = env.OAUTH_PROVIDER;
  try {
    if (request.method === "GET") {
      const parsed = await oauth.parseAuthRequest(request);
      const description = await oauth.describeConsent(parsed);
      const consent = await oauth.beginConsent(parsed);
      const created = await pairing(env, new Request("http://do/internal/oauth-global/requests", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          etiqueta_de_aplicacion: description.clientName,
          alcances: description.scope,
        }),
      }));
      if (!created.ok) return json(503, { error: "oauth_request_unavailable" });
      const body = await created.json() as { request_id: string };
      consent.headers.set("content-type", "text/html; charset=utf-8");
      consent.headers.set("cache-control", "no-store");
      return new Response(consentPage({
        clientName: description.clientName,
        ...(description.clientDomain ? { clientDomain: description.clientDomain } : {}),
        redirectHost: description.redirectHost,
        scopes: description.scope,
        handle: consent.handle,
        requestId: body.request_id,
      }), { headers: consent.headers });
    }

    if (request.method === "POST") {
      const form = await request.formData();
      const handle = String(form.get("handle") ?? "");
      const requestId = String(form.get("request_id") ?? "");
      const decision = String(form.get("decision") ?? "");
      if (decision !== "aprobar") {
        const denied = await oauth.denyConsent(request, handle, { description: "La persona denegó el acceso en VERA." });
        await pairing(env, new Request(
          `http://do/internal/oauth-global/requests/${encodeURIComponent(requestId)}`,
          { method: "DELETE" },
        ));
        return new Response(null, { status: 302, headers: denied.headers });
      }
      const detailsResponse = await pairing(
        env,
        `http://do/internal/oauth-global/requests/${encodeURIComponent(requestId)}/details`,
      );
      if (!detailsResponse.ok) return json(409, { error: "oauth_request_not_approved" });
      const details = await detailsResponse.json() as {
        estado?: unknown;
        instalacion_id_publico?: unknown;
        cliente_principal_id?: unknown;
        alcances?: unknown;
      };
      if (
        details.estado !== "aprobada" ||
        typeof details.instalacion_id_publico !== "string" ||
        typeof details.cliente_principal_id !== "string" ||
        !Array.isArray(details.alcances)
      ) return json(409, { error: "oauth_request_not_approved" });

      const approved = await oauth.approveConsent(request, handle, {
        scope: details.alcances.filter((scope): scope is string => typeof scope === "string"),
      });
      const { redirectTo } = await oauth.completeAuthorization({
        request: approved.request,
        userId: details.instalacion_id_publico,
        metadata: { installationId: details.instalacion_id_publico },
        scope: approved.request.scope,
        props: {
          installationId: details.instalacion_id_publico,
          principalId: details.cliente_principal_id,
        } satisfies OAuthProps,
        revokeExistingGrants: false,
      });
      await pairing(env, new Request(
        `http://do/internal/oauth-global/requests/${encodeURIComponent(requestId)}`,
        { method: "DELETE" },
      ));
      approved.headers.set("location", redirectTo);
      return new Response(null, { status: 302, headers: approved.headers });
    }
    return json(405, { error: "method_not_allowed" });
  } catch (error) {
    if (error instanceof AuthorizationError && error.redirectTo) return Response.redirect(error.redirectTo, 302);
    if (error instanceof AuthorizationError || error instanceof CimdFetchError) {
      const message = error instanceof AuthorizationError ? error.description : "No pudimos verificar la aplicación.";
      return new Response(escapeHtml(message), { status: 400, headers: { "content-type": "text/plain; charset=utf-8" } });
    }
    throw error;
  }
}

const oauthMcpHandler = {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const auth = (ctx as ExecutionContext & { props?: OAuthProps; auth?: { scope?: string[] } });
    const props = auth.props;
    if (!props?.installationId || !props.principalId) return json(401, { error: "invalid_token" });
    if (request.method === "GET") {
      return new Response(null, { status: 405, headers: { allow: "POST, DELETE" } });
    }
    const installation = env.INSTALLATIONS.get(env.INSTALLATIONS.idFromName(props.installationId));
    const headers = new Headers();
    for (const name of ["content-type", "accept", "origin", "mcp-session-id"]) {
      const value = request.headers.get(name);
      if (value !== null) headers.set(name, value);
    }
    headers.set("x-vera-oauth-principal", props.principalId);
    headers.set("x-vera-oauth-scopes", (auth.auth?.scope ?? []).join(" "));
    const target = request.method === "DELETE" ? "http://do/internal/mcp/oauth/close" : "http://do/internal/mcp/oauth";
    return installation.fetch(new Request(target, {
      method: request.method,
      headers,
      body: request.method === "POST" ? await request.arrayBuffer() : undefined,
    }));
  },
} satisfies ExportedHandler<Env>;

const relayHandler = {
  async fetch(request: Request, env: OAuthEnv): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/authorize" && (request.method === "GET" || request.method === "POST")) {
      return authorize(request, env);
    }

    const oauthStatusMatch = url.pathname.match(/^\/oauth\/requests\/([^/]+)\/status$/);
    if (request.method === "GET" && oauthStatusMatch) {
      return pairing(env, `http://do/internal/oauth-global/requests/${encodeURIComponent(oauthStatusMatch[1])}/status`);
    }

    if (request.method === "GET" && url.pathname === "/health") {
      return json(200, { service: "vera-conecta", status: "ok", version: VERSION, protocol: 1 });
    }
    if (request.method === "GET" && url.pathname === "/") return landingResponse(request);

    if (request.method === "POST" && url.pathname === "/pairings") {
      return pairing(env, new Request("http://do/internal/pairings", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: await request.text(),
      }));
    }
    const claimMatch = url.pathname.match(/^\/pairings\/([^/]+)\/claim$/);
    if (request.method === "POST" && claimMatch) {
      return pairing(env, new Request("http://do/internal/pairings/claim", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ codigo: decodeURIComponent(claimMatch[1]) }),
      }));
    }

    const linkMatch = url.pathname.match(/^\/v\/([^/]+)\/link$/);
    if (request.method === "GET" && linkMatch) {
      if (request.headers.get("Upgrade") !== "websocket") return json(400, { error: "se_esperaba_websocket" });
      const installation = env.INSTALLATIONS.get(env.INSTALLATIONS.idFromName(decodeURIComponent(linkMatch[1])));
      const target = new URL("http://do/internal/link"); target.search = url.search;
      return installation.fetch(new Request(target, request));
    }

    const oauthDesktopMatch = url.pathname.match(/^\/v\/([^/]+)\/oauth\/requests\/([^/]+)(?:\/(decision))?$/);
    if (oauthDesktopMatch) {
      const installation = env.INSTALLATIONS.get(env.INSTALLATIONS.idFromName(decodeURIComponent(oauthDesktopMatch[1])));
      const requestId = encodeURIComponent(decodeURIComponent(oauthDesktopMatch[2]));
      if (request.method === "GET" && oauthDesktopMatch[3] === undefined) {
        return installation.fetch(new Request(`http://do/internal/oauth/requests/${requestId}`, {
          headers: { authorization: request.headers.get("authorization") ?? "" },
        }));
      }
      if (request.method === "POST" && oauthDesktopMatch[3] === "decision") {
        return installation.fetch(new Request(`http://do/internal/oauth/requests/${requestId}/decision`, {
          method: "POST", headers: { "content-type": "application/json" }, body: await request.text(),
        }));
      }
    }

    const controlMatch = url.pathname.match(/^\/v\/([^/]+)\/(rotate|rotate\/confirm|revoke)$/);
    if (request.method === "POST" && controlMatch) {
      const installation = env.INSTALLATIONS.get(env.INSTALLATIONS.idFromName(decodeURIComponent(controlMatch[1])));
      return installation.fetch(new Request(`http://do/internal/${controlMatch[2]}`, {
        method: "POST", headers: { "content-type": "application/json" }, body: await request.text(),
      }));
    }

    const clientsMatch = url.pathname.match(/^\/v\/([^/]+)\/clients$/);
    if (clientsMatch && (request.method === "POST" || request.method === "GET")) {
      const installation = env.INSTALLATIONS.get(env.INSTALLATIONS.idFromName(decodeURIComponent(clientsMatch[1])));
      if (request.method === "GET") return installation.fetch(new Request("http://do/internal/clients", {
        headers: { authorization: request.headers.get("authorization") ?? "" },
      }));
      return installation.fetch(new Request("http://do/internal/clients", {
        method: "POST", headers: { "content-type": "application/json" }, body: await request.text(),
      }));
    }

    const clientActionMatch = url.pathname.match(/^\/v\/([^/]+)\/clients\/([^/]+)\/(claim|refresh|revoke)$/);
    if (request.method === "POST" && clientActionMatch) {
      const installation = env.INSTALLATIONS.get(env.INSTALLATIONS.idFromName(decodeURIComponent(clientActionMatch[1])));
      return installation.fetch(new Request(
        `http://do/internal/clients/${encodeURIComponent(decodeURIComponent(clientActionMatch[2]))}/${clientActionMatch[3]}`,
        { method: "POST", headers: { "content-type": "application/json" }, body: await request.text() },
      ));
    }

    const mcpMatch = url.pathname.match(/^\/v\/([^/]+)\/mcp$/);
    if (mcpMatch && (request.method === "POST" || request.method === "DELETE")) {
      const installation = env.INSTALLATIONS.get(env.INSTALLATIONS.idFromName(decodeURIComponent(mcpMatch[1])));
      return installation.fetch(new Request("http://do/internal/mcp", request));
    }

    const capturesMatch = url.pathname.match(/^\/v\/([^/]+)\/captures$/);
    if (request.method === "POST" && capturesMatch) {
      const installation = env.INSTALLATIONS.get(env.INSTALLATIONS.idFromName(decodeURIComponent(capturesMatch[1])));
      return installation.fetch(new Request("http://do/internal/captures", request));
    }

    const servicioMatch = url.pathname.match(/^\/v\/([^/]+)\/servicio$/);
    if (request.method === "POST" && servicioMatch) {
      const installation = env.INSTALLATIONS.get(env.INSTALLATIONS.idFromName(decodeURIComponent(servicioMatch[1])));
      return installation.fetch(new Request("http://do/internal/servicio", {
        method: "POST", headers: { "content-type": "application/json" }, body: await request.text(),
      }));
    }

    return json(501, { error: "not_implemented", detail: localized(localeFrom(request),
      "El relay permanece cerrado hasta que sus contratos estén especificados y probados.",
      "The relay remains closed until its contracts are specified and tested.") });
  },
} satisfies ExportedHandler<OAuthEnv>;

const providers = new Map<string, OAuthProvider<Env>>();

function providerFor(origin: string): OAuthProvider<Env> | undefined {
  if (!ALLOWED_ORIGINS.has(origin)) return undefined;
  let provider = providers.get(origin);
  if (provider) return provider;
  provider = new OAuthProvider<Env>({
    apiRoute: "/mcp",
    apiHandler: oauthMcpHandler,
    defaultHandler: relayHandler as ExportedHandler<Env>,
    authorizeEndpoint: "/authorize",
    tokenEndpoint: "/oauth/token",
    clientRegistrationEndpoint: "/register",
    accessTokenTTL: 60 * 60,
    refreshTokenTTL: 90 * 24 * 60 * 60,
    scopesSupported: ["read", "write", "delete"],
    resourceMetadata: {
      resource: `${origin}/mcp`,
      authorization_servers: [origin],
      resource_name: "VERA",
    },
    requiredScopes: ["read", "write"],
    clientIdMetadataDocumentEnabled: true,
  });
  providers.set(origin, provider);
  return provider;
}

export default {
  fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const provider = providerFor(new URL(request.url).origin);
    if (!provider) return Promise.resolve(json(404, { error: "unknown_origin" }));
    return provider.fetch(request, env, ctx);
  },
} satisfies ExportedHandler<Env>;
