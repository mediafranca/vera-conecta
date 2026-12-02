import { SELF } from "cloudflare:test";
import { describe, expect, it } from "vitest";

describe("borde del relay", () => {
  it("/health responde sin exponer estado de instalaciones", async () => {
    const response = await SELF.fetch("https://vera-conecta.test/health");
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ service: "vera-conecta", status: "ok", version: "0.2.1", protocol: 1 });
  });

  it("cierra las rutas de producto que aún no están probadas extremo a extremo", async () => {
    const response = await SELF.fetch("https://vera-conecta.test/v/inexistente/mcp");
    expect(response.status).toBe(501);
  });

  it("mantiene estable el código de error y localiza sólo su explicación", async () => {
    const response = await SELF.fetch("https://vera-conecta.test/no-existe", {
      headers: { "accept-language": "en" },
    });
    expect(response.status).toBe(501);
    expect(await response.json()).toEqual({
      error: "not_implemented",
      detail: "The relay remains closed until its contracts are specified and tested.",
    });
  });
});
