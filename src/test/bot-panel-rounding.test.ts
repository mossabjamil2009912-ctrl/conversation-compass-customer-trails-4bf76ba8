import { describe, expect, it } from "vitest";
import workflow from "../../n8n/actes-whatsapp-bot-v35--0XTNcO8mFT8cXsEB.json";
import { DEFAULT_FORMULAS } from "@/lib/formulas";
import { feasiblePanels, type InvSpec } from "@/lib/sizing";

describe("bot/app electrical rounding parity", () => {
  it("both round the 250,000 bill to 10 panels and two strings on one 8 kW inverter", () => {
    const node = workflow.nodes.find((n) => typeof n.parameters.jsCode === "string" && n.parameters.jsCode.includes("function ACTES_PANEL_FORMULAS"));
    const code = node?.parameters.jsCode;
    if (typeof code !== "string") throw new Error("Missing bot rounding port");
    const start = code.indexOf("function ACTES_PANEL_FORMULAS");
    const end = code.indexOf("function szLvRatio", start);
    const panelsStart = code.indexOf("function szPanels(");
    const panelsEnd = code.indexOf("function szBatteries", panelsStart);
    if (end < start || panelsEnd < panelsStart) throw new Error("Missing sizing functions");
    const f = { ...DEFAULT_FORMULAS, sun: 5.5, coldFactor: 1, vmaxSingle: 425 };
    const inv: InvSpec = { key: "INV_DEYE_8K_1P", kw: 8, price: 1080, name: "Deye 8", hv: false, three: false };
    const run = new Function("ACTES_F", "szF", "inv", `${code.slice(start, end)}; ${code.slice(panelsStart, panelsEnd)}; return { units: szUnits(inv,250000/290/26,0), plan: szPanels(250000/290/26,Object.assign({},inv,{units:1})), limited: ACTES_FEASIBLEPANELS(9,inv,1,Object.assign(ACTES_PANEL_FORMULAS(),{pvMax:{INV_DEYE_8K_1P:6.48}})) };`);
    const result = run(f, () => ({ ...f, maxInv: f.maxInverters }), inv);
    expect(result).toEqual({ units: 1, plan: { panels: 10, strings: 2 }, limited: null });
    expect(result.plan).toEqual(feasiblePanels(9, inv, 1, f));
  });
});