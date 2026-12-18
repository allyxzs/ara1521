import { test } from "node:test";
import assert from "node:assert/strict";
import { analyze, demoInput } from "../src/core.ts";
import { graficoSvg } from "../src/grafico.ts";

test("demo tally: quorum met, two pass, qualified majority fails", () => {
  const r = analyze(demoInput());
  assert.equal(r.metrics.find((m) => m.label === "quorum_needed")?.value, 30);
  assert.equal(r.items[0].status, "passed_s");
  assert.equal(r.items[1].status, "passed_s");
  assert.equal(r.items[2].status, "failed_s");
  assert.ok(!r.warnings.includes("quorum_not_met"));
});
test("quorum not met warns and halves score", () => {
  const r = analyze({ total_units: 60, present: 20, motions: [{ title: "X", yes: 15, no: 5, abstain: 0 }] });
  assert.ok(r.warnings.includes("quorum_not_met"));
  assert.ok(r.score < 20);
});
test("tie is reported as tied", () => {
  const r = analyze({ total_units: 10, present: 10, motions: [{ title: "X", yes: 5, no: 5, abstain: 0 }] });
  assert.equal(r.items[0].status, "tied_s");
});
test("votes exceeding present warn", () => {
  const r = analyze({ total_units: 10, present: 6, motions: [{ title: "X", yes: 5, no: 4, abstain: 0 }] });
  assert.ok(r.warnings.includes("votes_exceed_present"));
});
test("empty motions throw", () => {
  assert.throws(() => analyze({ total_units: 10, present: 5, motions: [] }));
});
test("grafico deterministic", () => {
  const r = analyze(demoInput());
  assert.equal(graficoSvg(r), graficoSvg(r));
});
