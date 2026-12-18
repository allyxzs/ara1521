import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { makeServer } from "../src/servidor.ts";

test("health, demo, post and page over HTTP", async () => {
  const server = makeServer();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  assert.ok(addr && typeof addr === "object");
  const base = `http://127.0.0.1:${addr.port}`;
  try {
    const health = await (await fetch(base + "/api/health")).json();
    assert.deepEqual(health, { ok: true, agente: "ara1521", porta: 15210 });
    const demo = await (await fetch(base + "/api/demo")).json();
    assert.ok(Array.isArray(demo.items) && demo.items.length > 0);
    const body = readFileSync(new URL("../exemplo/votacao.json", import.meta.url), "utf-8");
    const post = await fetch(base + "/api/tally", { method: "POST", headers: { "Content-Type": "application/json" }, body });
    assert.equal(post.status, 200);
    const bad = await fetch(base + "/api/tally", { method: "POST", body: "{bad" });
    assert.equal(bad.status, 400);
    const page = await (await fetch(base + "/")).text();
    assert.ok(page.includes('data-lang="es"'));
  } finally {
    server.closeAllConnections(); server.close();
  }
});
