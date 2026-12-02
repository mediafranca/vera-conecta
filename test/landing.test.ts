import { SELF } from "cloudflare:test";
import { describe, expect, it } from "vitest";

describe("página pública en la raíz", () => {
  it("GET / muestra el estado de staging sin exponer nada del relay", async () => {
    const response = await SELF.fetch("https://vera-conecta.test/");
    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toContain("text/html");
    expect(response.headers.get("content-language")).toBe("es");
    expect(response.headers.get("vary")).toBe("accept-language");
    expect(response.headers.get("content-security-policy")).toContain("default-src 'none'");
    const body = await response.text();
    expect(body).toContain("VERA Conecta");
    expect(body).toContain("Entorno de prueba activo");
    expect(body).toContain("Un puente, no otra biblioteca");
    expect(body).toContain("Conectar un agente");
    expect(body).toContain("Claude Code (Anthropic)");
    expect(body).toContain("Codex CLI (OpenAI)");
    expect(body).toContain("VERA Clip");
    expect(body).toContain("La comodidad de red nunca se convierte");
    expect(body).toContain("--bg:#e1e1df");
    expect(body).toContain("--accent:#fd8a58");
    expect(body).toContain('aria-label="VERA Conecta"');
    expect(body).toContain('rel="icon"');
    expect(body).toContain('name="description"');
    expect(body).toContain('hreflang="en"');
    expect(body).toContain("Versión 0.3.2");
    expect(body).not.toContain("<script");
  });

  it("negocia inglés y permite volver explícitamente a español", async () => {
    const response = await SELF.fetch("https://vera-conecta.test/", {
      headers: { "accept-language": "en-US,en;q=0.9,es;q=0.8" },
    });
    expect(response.headers.get("content-language")).toBe("en");
    const body = await response.text();
    expect(body).toContain('<html lang="en">');
    expect(body).toContain("Test environment active");
    expect(body).toContain("A bridge, not another library");
    expect(body).toContain("Connect an agent");
    expect(body).toContain("Capabilities and limits");
    expect(body).toContain("Open infrastructure by MediaFranca");
    expect(body).toContain('href="/?lang=es"');
    expect(body).toContain("Version 0.3.2");
  });

  it("el parámetro de idioma prevalece sobre Accept-Language", async () => {
    const response = await SELF.fetch("https://vera-conecta.test/?lang=es", {
      headers: { "accept-language": "en" },
    });
    expect(response.headers.get("content-language")).toBe("es");
    expect(await response.text()).toContain("Entorno de prueba activo");
  });

  it("distingue el dominio productivo", async () => {
    const response = await SELF.fetch("https://conecta.mediafranca.net/");
    expect(response.status).toBe(200);
    expect(await response.text()).toContain("Servicio comunitario operativo");
  });

  it("no interfiere con las rutas del relay", async () => {
    const health = await SELF.fetch("https://vera-conecta.test/health");
    expect(health.status).toBe(200);
    const closed = await SELF.fetch("https://vera-conecta.test/v/inexistente/mcp");
    expect(closed.status).toBe(501);
  });

  it("no responde HTML para métodos que no son GET", async () => {
    const response = await SELF.fetch("https://vera-conecta.test/", { method: "POST" });
    expect(response.status).toBe(501);
  });
});
