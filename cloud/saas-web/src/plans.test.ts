import { describe, expect, it } from "vitest";
import { PLANS, REFERENCE_PRICES, rupees } from "./plans";

describe("plans", () => {
  it("are half the reference prices", () => {
    expect(PLANS.map((p) => [p.code, p.price])).toEqual([["base", 6_000], ["growth", 10_000], ["scale", 15_000]]);
    for (const p of PLANS) expect(p.price).toBe(REFERENCE_PRICES[p.code] * 0.5);
  });
  it("show prices in Indian format", () => {
    expect(rupees(10_800)).toBe("₹10,800");
    expect(rupees(1_00_000)).toBe("₹1,00,000");
  });
});
