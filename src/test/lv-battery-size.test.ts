import { describe, it, expect } from "vitest";
import { lvBatSizes } from "@/lib/lv-battery";

// User rule: capacity close to the need → 5.12 kWh; large need → 16 kWh; tie range → both.
describe("LV battery size rule (capacity C = night ÷ DoD)", () => {
  const forC = (c: number) => lvBatSizes(c, 1);
  it("C 20 → 5.12 kWh only (4 batteries, not 2×16)", () => { const r = forC(20); expect(r.sizes).toEqual([5]); expect(r.count[5]).toBe(4); });
  it("C 30 → 16 kWh only (2 batteries)", () => { const r = forC(30); expect(r.sizes).toEqual([16]); expect(r.count[16]).toBe(2); });
  it("C 15 → both: 1×16 or 3×5.12", () => { const r = forC(15); expect(r.sizes).toEqual([5, 16]); expect(r.count).toEqual({ 5: 3, 16: 1 }); });
  it("C 8 → 5.12 kWh only", () => expect(forC(8).sizes).toEqual([5]));
  it("DoD is applied: night 17 at DoD 0.85 = C 20 → 5.12 only", () => expect(lvBatSizes(17, 0.85).sizes).toEqual([5]));
});
