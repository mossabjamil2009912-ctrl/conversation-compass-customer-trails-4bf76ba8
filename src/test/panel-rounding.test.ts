import { describe, expect, it } from "vitest";
import { DEFAULT_FORMULAS, electricalLayout } from "@/lib/formulas";
import { buildSystem, feasiblePanels, inverterOptions, panelsFor, rawPanels, type InvPick } from "@/lib/sizing";

const f = { ...DEFAULT_FORMULAS, sun: 5.5, lvMaxKw: 20, coldFactor: 1, vmaxSingle: 425 };
const inv: InvPick = { key: "INV_DEYE_8K_1P", name: "Deye 8", kw: 8, hv: false, three: false, price: 1080, cost: 1080, units: 1 };
const items = [{ key: inv.key, name: inv.name, price: inv.price, unit: "حبة", category: "inverters" }, { key: "PV_SUNTECH_720", name: "720", price: 100, unit: "حبة", category: "panels" }];

describe("upward electrical panel rounding", () => {
  it("250,000 bill at 290 per kWh over 26 days selects one 8 kW inverter with 10 panels", () => {
    const need = 250000 / 290 / 26;
    expect(rawPanels(need, f)).toBe(9);
    expect(electricalLayout(9, false, 1, f, inv.key).valid).toBe(false);
    expect(inverterOptions(items, need, false, f)).toMatchObject([{ key: inv.key, units: 1 }]);
    expect(panelsFor(need, inv, f)).toEqual({ panels: 10, strings: 2 });
    expect(buildSystem([], items, need, 70, inv, f)).toContainEqual(["PV_SUNTECH_720", 10]);
    expect(electricalLayout(10, false, 1, f, inv.key)).toMatchObject({ valid: true, lengths: [5, 5] });
  });
  it("retains already valid 8-panel counts", () => {
    expect(feasiblePanels(8, inv, 1, f)).toEqual({ panels: 8, strings: 1 });
  });
  it("never exceeds real PV input to obtain a valid layout", () => {
    const limited = { ...f, pvMax: { ...f.pvMax, [inv.key]: 6.48 } };
    expect(feasiblePanels(9, inv, 1, limited)).toBeNull();
  });
});