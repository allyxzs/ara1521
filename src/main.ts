import { readFileSync } from "node:fs";
import { analyze, demoInput, AGENT, PORT } from "./core.ts";
import { graficoSvg } from "./grafico.ts";
import { makeServer } from "./servidor.ts";

const DISCLAIMERS: Record<string, string> = {
  en: "Honest limits: a counting aid, not legal advice and not a certification of any vote. Quorum and approval fractions depend on your convention/bylaws and applicable law (some matters demand qualified majorities) — verify the rule for each motion before relying on the result.",
  pt: "Limites honestos: ajuda de contagem, não é aconselhamento jurídico nem certificação de votação. Quórum e frações de aprovação dependem da convenção/regimento e da lei aplicável (certas matérias exigem maiorias qualificadas) — verifique a regra de cada pauta antes de confiar no resultado.",
  es: "Límites honestos: ayuda de conteo, no es asesoramiento jurídico ni certificación de ninguna votación. El quórum y las fracciones de aprobación dependen de los estatutos y la ley aplicable (algunos temas exigen mayorías cualificadas) — verifica la regla de cada moción antes de confiar en el resultado.",
};
const args: string[] = [];
let lang = "en";
for (let i = 2; i < process.argv.length; i++) {
  if (process.argv[i] === "--lang" && process.argv[i + 1]) { lang = process.argv[++i]; }
  else args.push(process.argv[i]);
}
if (!DISCLAIMERS[lang]) lang = "en";
const cmd = args[0] || "demo";
try {
  if (cmd === "--version" || cmd === "version") console.log(AGENT + " 1.0.0");
  else if (cmd === "demo") { console.log(JSON.stringify(analyze(demoInput()), null, 2)); console.error(DISCLAIMERS[lang]); }
  else if (cmd === "tally") {
    if (!args[1]) { console.error("usage: " + AGENT + " tally <file.json>"); process.exit(2); }
    console.log(JSON.stringify(analyze(JSON.parse(readFileSync(args[1], "utf-8"))), null, 2));
  }
  else if (cmd === "grafico") process.stdout.write(graficoSvg(analyze(demoInput())));
  else if (cmd === "serve") { makeServer().listen(PORT, "127.0.0.1", () => console.log(`ARA 1521 Assembly Vote Counter at http://127.0.0.1:${PORT}`)); }
  else { console.error("usage: " + AGENT + " [demo|tally <file.json>|grafico|serve|--version] [--lang en|pt|es]"); process.exit(2); }
} catch (e) { console.error(String(e)); process.exit(1); }
