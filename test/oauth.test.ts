import { SELF } from "cloudflare:test";
import { describe, expect, it } from "vitest";

const origin = "https://conecta.mediafranca.net";
const resource = `${origin}/mcp`;

function base64url(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
}

async function challenge(verifier: string): Promise<string> {
  return base64url(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier))));
}

async function pair(): Promise<{ id: string; secret: string }> {
  const start = await SELF.fetch(`${origin}/pairings`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ version_ofrecida: 1 }),
  });
  const { codigo } = await start.json() as { codigo: string };
  const claim = await SELF.fetch(`${origin}/pairings/${encodeURIComponent(codigo)}/claim`, { method: "POST" });
  const body = await claim.json() as { id_publico: string; secreto_de_enlace: string };
  return { id: body.id_publico, secret: body.secreto_de_enlace };
}

async function openLink(installation: { id: string; secret: string }): Promise<WebSocket> {
  const url = new URL(`${origin}/v/${installation.id}/link`);
  url.searchParams.set("prueba_de_secreto", installation.secret);
  url.searchParams.set("version_ofrecida", "1");
  url.searchParams.set("identificador_efimero", crypto.randomUUID());
  const response = await SELF.fetch(url, { headers: { Upgrade: "websocket" } });
  const socket = response.webSocket;
  if (!socket) throw new Error("se esperaba WebSocket");
  socket.accept();
  return socket;
}

function nextMessage(socket: WebSocket): Promise<Record<string, unknown>> {
  return new Promise((resolve) => socket.addEventListener("message", (event: MessageEvent) => {
    resolve(JSON.parse(event.data as string) as Record<string, unknown>);
  }, { once: true }));
}

async function registeredClient(): Promise<{ clientId: string }> {
  const response = await SELF.fetch(`${origin}/register`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      client_name: "Agente de prueba",
      redirect_uris: ["https://agent.example/callback"],
      grant_types: ["authorization_code", "refresh_token"],
      response_types: ["code"],
      token_endpoint_auth_method: "none",
    }),
  });
  expect(response.status).toBe(201);
  const body = await response.json() as { client_id: string };
  return { clientId: body.client_id };
}

describe("OAuth universal de VERA Conecta", () => {
  it("publica discovery y desafía /mcp sin revelar instalaciones", async () => {
    const metadata = await SELF.fetch(`${origin}/.well-known/oauth-protected-resource/mcp`);
    expect(metadata.status).toBe(200);
    expect(await metadata.json()).toMatchObject({
      resource,
      authorization_servers: [origin],
      scopes_supported: ["read", "write"],
    });
    const challengeResponse = await SELF.fetch(resource, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize" }),
    });
    expect(challengeResponse.status).toBe(401);
    expect(challengeResponse.headers.get("www-authenticate")).toContain("resource_metadata=");
  });

  it("publica una identidad OAuth separada y coherente en staging", async () => {
    const stagingOrigin = "https://vera-conecta-staging.mediafranca.workers.dev";
    const metadata = await SELF.fetch(`${stagingOrigin}/.well-known/oauth-protected-resource/mcp`);
    expect(metadata.status).toBe(200);
    expect(await metadata.json()).toMatchObject({
      resource: `${stagingOrigin}/mcp`,
      authorization_servers: [stagingOrigin],
    });

    const authorization = await SELF.fetch(`${stagingOrigin}/.well-known/oauth-authorization-server`);
    expect(authorization.status).toBe(200);
    expect(await authorization.json()).toMatchObject({
      issuer: stagingOrigin,
      protected_resources: [`${stagingOrigin}/mcp`],
    });
  });

  it("completa PKCE sólo después de una decisión autenticada en VERA Desktop", async () => {
    const installation = await pair();
    const desktop = await openLink(installation);
    const client = await registeredClient();
    const verifier = "vera-conecta-pkce-verifier-0123456789abcdefghijklmnop";
    const authorizeUrl = new URL(`${origin}/authorize`);
    authorizeUrl.searchParams.set("response_type", "code");
    authorizeUrl.searchParams.set("client_id", client.clientId);
    authorizeUrl.searchParams.set("redirect_uri", "https://agent.example/callback");
    authorizeUrl.searchParams.set("scope", "read write");
    authorizeUrl.searchParams.set("state", "estado-prueba");
    authorizeUrl.searchParams.set("code_challenge", await challenge(verifier));
    authorizeUrl.searchParams.set("code_challenge_method", "S256");
    authorizeUrl.searchParams.set("resource", resource);

    const page = await SELF.fetch(authorizeUrl);
    expect(page.status).toBe(200);
    const html = await page.text();
    const handle = html.match(/name="handle" value="([^"]+)"/)?.[1];
    const requestId = html.match(/name="request_id" value="([^"]+)"/)?.[1];
    expect(handle).toBeTruthy();
    expect(requestId).toBeTruthy();
    expect(html).toContain(`vera://conecta/authorize?request=${encodeURIComponent(requestId!)}`);
    const cookie = page.headers.get("set-cookie")?.split(";")[0];
    expect(cookie).toBeTruthy();

    const inspect = await SELF.fetch(
      `${origin}/v/${installation.id}/oauth/requests/${encodeURIComponent(requestId!)}`,
      { headers: { authorization: `Bearer ${installation.secret}` } },
    );
    expect(inspect.status).toBe(200);
    expect(await inspect.json()).toMatchObject({
      etiqueta_de_aplicacion: "Agente de prueba",
      alcances: ["read", "write"],
    });

    const approve = await SELF.fetch(
      `${origin}/v/${installation.id}/oauth/requests/${encodeURIComponent(requestId!)}/decision`,
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ prueba_de_secreto: installation.secret, decision: "aprobar" }),
      },
    );
    expect(approve.status).toBe(200);

    const finish = await SELF.fetch(`${origin}/authorize`, {
      method: "POST",
      headers: {
        "content-type": "application/x-www-form-urlencoded",
        cookie: cookie!,
      },
      body: new URLSearchParams({ handle: handle!, request_id: requestId!, decision: "aprobar" }),
      redirect: "manual",
    });
    expect(finish.status).toBe(302);
    const redirect = new URL(finish.headers.get("location")!);
    expect(redirect.origin + redirect.pathname).toBe("https://agent.example/callback");
    expect(redirect.searchParams.get("state")).toBe("estado-prueba");
    const code = redirect.searchParams.get("code");
    expect(code).toBeTruthy();

    const tokenResponse = await SELF.fetch(`${origin}/oauth/token`, {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "authorization_code",
        code: code!,
        redirect_uri: "https://agent.example/callback",
        client_id: client.clientId,
        code_verifier: verifier,
        resource,
      }),
    });
    expect(tokenResponse.status).toBe(200);
    const token = await tokenResponse.json() as { access_token: string; refresh_token?: string; scope: string };
    expect(token.access_token).toBeTruthy();
    expect(token.refresh_token).toBeTruthy();
    expect(token.scope.split(" ").sort()).toEqual(["read", "write"]);

    const mcpPromise = SELF.fetch(resource, {
      method: "POST",
      headers: {
        authorization: `Bearer ${token.access_token}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize" }),
    });
    const envelope = await nextMessage(desktop);
    expect(envelope).toMatchObject({ tipo: "sobre", alcance: "read", clase: "lectura" });
    desktop.send(JSON.stringify({
      tipo: "sobre_respuesta", request_id: envelope.request_id,
      payload: { jsonrpc: "2.0", id: 1, result: { protocolVersion: "2025-11-25" } },
    }));
    const mcp = await mcpPromise;
    expect(mcp.status).toBe(200);
    expect(await mcp.json()).toMatchObject({ result: { protocolVersion: "2025-11-25" } });
    desktop.close(1000, "fin");
  });

  it("no deja decidir una solicitud con el secreto de otra instalación", async () => {
    const [a, b] = await Promise.all([pair(), pair()]);
    const client = await registeredClient();
    const verifier = "another-verifier-0123456789abcdefghijklmnopqrstuvwxyz";
    const url = new URL(`${origin}/authorize`);
    url.search = new URLSearchParams({
      response_type: "code", client_id: client.clientId,
      redirect_uri: "https://agent.example/callback", scope: "read write", state: "x",
      code_challenge: await challenge(verifier), code_challenge_method: "S256", resource,
    }).toString();
    const page = await SELF.fetch(url);
    const html = await page.text();
    const requestId = html.match(/name="request_id" value="([^"]+)"/)?.[1] ?? "";

    const wrong = await SELF.fetch(`${origin}/v/${a.id}/oauth/requests/${requestId}/decision`, {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ prueba_de_secreto: b.secret, decision: "aprobar" }),
    });
    expect(wrong.status).toBe(401);
    const status = await SELF.fetch(`${origin}/oauth/requests/${requestId}/status`);
    expect(await status.json()).toEqual({ estado: "pendiente" });
  });
});
