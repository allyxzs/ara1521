import type { Result } from "./core.ts";
const esc = (s: string): string => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export function graficoSvg(res: Result): string {
  const h = 90 + res.items.length * 46;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 ${h}" role="img" aria-label="ARA 1521 chart"><rect width="900" height="${h}" fill="#0b0d12"/><text x="36" y="48" fill="#f4f1ea" font-family="sans-serif" font-size="28" font-weight="bold">ARA 1521 — Assembly Vote Counter</text>`;
  res.items.forEach((it, i) => {
    const y = 78 + i * 46, w = Math.max(4, Math.round(it.value * 4.2));
    const title = it.title.length > 34 ? it.title.slice(0, 33) + "…" : it.title;
    s += `<text x="36" y="${y + 17}" fill="#cfc8b8" font-family="sans-serif" font-size="17">${esc(title)}</text><rect x="380" y="${y}" width="${w}" height="22" rx="11" fill="#f472b6"/><text x="${392 + w}" y="${y + 17}" fill="#f4f1ea" font-family="sans-serif" font-size="17">${Math.round(it.value)}</text>`;
  });
  return s + "</svg>\n";
}
