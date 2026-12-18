import { createServer } from "node:http";
import type { Server } from "node:http";
import { analyze, demoInput, AGENT, PORT } from "./core.ts";
import { paginaHtml } from "./pagina.ts";

export function makeServer(): Server {
  return createServer((req, res) => {
    const url = req.url || "/";
    if (url === "/") { res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" }); res.end(paginaHtml()); return; }
    if (url === "/api/health") { res.writeHead(200, { "Content-Type": "application/json" }); res.end(JSON.stringify({ ok: true, agente: AGENT, porta: PORT })); return; }
    if (url === "/api/demo") { res.writeHead(200, { "Content-Type": "application/json" }); res.end(JSON.stringify(analyze(demoInput()), null, 2)); return; }
    if (url === "/api/tally" && req.method === "POST") {
      let body = "";
      req.on("data", (c) => { body += c; });
      req.on("end", () => {
        try { const payload = JSON.stringify(analyze(JSON.parse(body)), null, 2); res.writeHead(200, { "Content-Type": "application/json" }); res.end(payload); }
        catch (e) { res.writeHead(400, { "Content-Type": "text/plain" }); res.end(String(e)); }
      });
      return;
    }
    res.writeHead(404); res.end("not found");
  });
}
