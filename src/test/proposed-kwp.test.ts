import { describe, expect, it } from "vitest";
import { DEFAULT_FORMULAS as D } from "@/lib/formulas";
import { proposedPanels, proposedKwp } from "@/lib/sizing";

describe("proposed capacity (panels counted before inverters)", () => {
  it("HV 70.36 kWp need → 102 panels → 73.44 kWp proposed", () => {
    const need = 70.36 * D.sun;
    expect(proposedPanels(need, true, D)).toBe(102);
    expect(proposedKwp(need, true, D)).toBeCloseTo(73.44, 2);
  });
});
