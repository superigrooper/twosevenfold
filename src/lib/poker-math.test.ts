import { describe, expect, it } from "vitest";
import {
  calculateCallEv,
  calculatePotOdds,
  calculateSpr,
  getSprCategory,
} from "./poker-math";

describe("calculatePotOdds", () => {
  it("calculates a 25 percent threshold for a 10 call into a 30 pot", () => {
    const result = calculatePotOdds(30, 10);
    expect(result.potAfterCall).toBe(40);
    expect(result.requiredEquity).toBe(0.25);
  });

  it("rejects a zero final pot", () => {
    expect(() => calculatePotOdds(0, 0)).toThrow(RangeError);
  });

  it("rejects negative values", () => {
    expect(() => calculatePotOdds(-1, 2)).toThrow(RangeError);
  });
});

describe("calculateCallEv", () => {
  it("returns zero at the break-even equity threshold", () => {
    expect(calculateCallEv(30, 10, 0.25)).toBe(0);
  });

  it("returns a positive value above the threshold", () => {
    expect(calculateCallEv(30, 10, 0.4)).toBeCloseTo(6);
  });

  it("rejects equity outside zero and one", () => {
    expect(() => calculateCallEv(30, 10, 1.2)).toThrow(RangeError);
  });
});

describe("calculateSpr", () => {
  it("calculates effective stack divided by pot", () => {
    expect(calculateSpr(120, 40)).toBe(3);
  });

  it("rejects a zero pot", () => {
    expect(() => calculateSpr(100, 0)).toThrow(RangeError);
  });
});

describe("getSprCategory", () => {
  it("returns the configured educational bands", () => {
    expect(getSprCategory(2.9)).toBe("low");
    expect(getSprCategory(3)).toBe("medium");
    expect(getSprCategory(6)).toBe("medium");
    expect(getSprCategory(6.1)).toBe("high");
  });
});
