export interface Motion { title: string; yes: number; no: number; abstain: number; required_fraction?: number }
export interface Input { total_units: number; present: number; quorum_fraction?: number; motions: Motion[] }
export interface Metric { label: string; value: number }
export interface Item { title: string; detail: string; status: string; value: number }
export interface Result { agent: string; score: number; metrics: Metric[]; items: Item[]; warnings: string[]; steps: string[] }

export const AGENT = "ara1521";
export const PORT = 15210;
const round1 = (v: number): number => Math.round(v * 10) / 10;
const clamp = (v: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, v));

export function demoInput(): Input {
  return { total_units: 60, present: 42, quorum_fraction: 0.5, motions: [
    { title: "Approve 2027 budget", yes: 30, no: 8, abstain: 4, required_fraction: 0.5 },
    { title: "Renovate playground", yes: 21, no: 19, abstain: 2, required_fraction: 0.5 },
    { title: "Change facade color", yes: 25, no: 15, abstain: 2, required_fraction: 0.6667 },
  ] };
}

export function analyze(input: Input): Result {
  if (!input || !Array.isArray(input.motions) || input.motions.length === 0) throw new Error("no motions");
  const total = Math.max(0, input.total_units || 0);
  const present = Math.max(0, input.present || 0);
  const quorumFraction = clamp(input.quorum_fraction ?? 0.5, 0, 1);
  const quorumNeeded = Math.ceil(total * quorumFraction);
  const warnings: string[] = [];
  const warn = (c: string): void => { if (!warnings.includes(c)) warnings.push(c); };
  if (present > total) warn("present_exceeds_total");
  if (present < quorumNeeded) warn("quorum_not_met");
  let passed = 0;
  const items: Item[] = input.motions.map((m) => {
    const yes = Math.max(0, m.yes || 0), no = Math.max(0, m.no || 0), abstain = Math.max(0, m.abstain || 0);
    const cast = yes + no + abstain;
    if (cast > present) warn("votes_exceed_present");
    if (cast > 0 && abstain / cast >= 0.25) warn("abstentions_high");
    const valid = yes + no;
    const yesPct = valid > 0 ? round1((yes / valid) * 100) : 0;
    const required = clamp(m.required_fraction ?? 0.5, 0, 1);
    let status = "failed_s";
    if (yes === no && valid > 0) status = "tied_s";
    else if (valid > 0 && yes / valid >= required) { status = "passed_s"; passed++; }
    if (status === "passed_s" && yes === no) status = "tied_s";
    return { title: String(m.title || "Motion"),
      detail: `yes ${yes} · no ${no} · abstain ${abstain} · yes ${yesPct}% of valid · required ${round1(required * 100)}%`,
      status, value: yesPct };
  });
  const participation = total > 0 ? round1((present / total) * 100) : 0;
  const score = round1(clamp(present >= quorumNeeded ? participation : participation / 2, 0, 100));
  return { agent: AGENT, score,
    metrics: [
      { label: "total_units", value: total }, { label: "present", value: present },
      { label: "quorum_needed", value: quorumNeeded }, { label: "participation", value: participation },
      { label: "motions", value: items.length }, { label: "passed", value: passed },
    ],
    items, warnings,
    steps: ["verify_quorum", "record_minutes", "announce_results", "archive_ballots"] };
}
