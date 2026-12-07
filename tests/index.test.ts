import { describe, it, expect } from "vitest";
import { Ids, buildOutput, TraceLog, findGaps, preserveUncertainty } from "../src/index.js";

describe("mvx", () => {
  it("generates unique ids", () => {
    expect(Ids.source()).not.toBe(Ids.source());
  });
  it("separates findings", () => {
    const out = buildOutput([{ id: Ids.finding(), text: "x", verified: true }], ["i"], ["a"], ["r"]);
    expect(out.requiresHumanReview).toBe(true);
    expect(out.findings.length).toBe(1);
  });
  it("trace is append-only frozen", () => {
    const log = new TraceLog();
    const r = log.append({ change: "c", rationale: "r", affected: [], verificationStatus: "ok", unresolved: [] });
    expect(log.all().length).toBe(1);
    expect(Object.isFrozen(r)).toBe(true);
  });
  it("finds gaps", () => {
    const c = { id: Ids.claim(), statement: "s", status: "verified" as const, confidence: 1, support: [], counterevidence: [] };
    expect(findGaps([c]).length).toBe(1);
    expect(preserveUncertainty([c])[0].status).toBe("uncertain");
  });
});
