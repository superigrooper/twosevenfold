import { describe, expect, it } from "vitest";
import {
  calculateEquityVsRange,
  parseCards,
  parseRangeNotation,
} from "./equity";

describe("parseRangeNotation", () => {
  it("expands pairs, suited hands, offsuit hands and all combinations", () => {
    expect(parseRangeNotation("AA")).toHaveLength(6);
    expect(parseRangeNotation("AKs")).toHaveLength(4);
    expect(parseRangeNotation("AKo")).toHaveLength(12);
    expect(parseRangeNotation("AK")).toHaveLength(16);
  });

  it("expands plus and interval notation", () => {
    expect(parseRangeNotation("QQ+")).toHaveLength(18);
    expect(parseRangeNotation("AJs+")).toHaveLength(12);
    expect(parseRangeNotation("TT-88")).toHaveLength(18);
    expect(parseRangeNotation("AJs-A9s")).toHaveLength(12);
  });

  it("removes duplicate combinations when ranges overlap", () => {
    expect(parseRangeNotation("AK, AKs")).toHaveLength(16);
  });

  it("rejects malformed or reversed ranges", () => {
    expect(() => parseRangeNotation("KAs")).toThrow(/старшую карту/);
    expect(() => parseRangeNotation("88-TT")).toThrow(/старшей пары/);
    expect(() => parseRangeNotation("AKx")).toThrow(/разобрать/);
  });
});

describe("parseCards", () => {
  it("normalizes case and reads space-separated cards", () => {
    expect(parseCards("as KH", 2, 2, "Hero")).toEqual(["As", "Kh"]);
  });

  it("rejects duplicate and invalid cards", () => {
    expect(() => parseCards("As As", 2, 2, "Hero")).toThrow(/несколько раз/);
    expect(() => parseCards("Ax Kh", 2, 2, "Hero")).toThrow(/неверно/);
  });
});

describe("calculateEquityVsRange", () => {
  it("splits the pot when both hands play the same board straight", () => {
    const result = calculateEquityVsRange(
      ["As", "Ah"],
      ["2c", "3d", "4h", "5s", "6c"],
      "KK",
    );
    expect(result.equity).toBe(0.5);
    expect(result.ties).toBe(6);
    expect(result.wins).toBe(0);
    expect(result.losses).toBe(0);
  });

  it("detects a made hand that beats the opponent on the river", () => {
    const result = calculateEquityVsRange(
      ["Qs", "Qh"],
      ["As", "Ah", "Kc", "Kd", "2s"],
      "JJ",
    );
    expect(result.equity).toBe(1);
    expect(result.wins).toBe(6);
    expect(result.losses).toBe(0);
  });

  it("removes impossible combinations blocked by known cards", () => {
    const result = calculateEquityVsRange(
      ["As", "Kh"],
      ["Kd", "7s", "2c"],
      "AA",
    );
    expect(result.rangeCombosBeforeBlockers).toBe(6);
    expect(result.liveRangeCombos).toBe(3);
    expect(result.removedCombos).toBe(3);
    expect(result.runoutsPerCombo).toBe(990);
    expect(result.totalOutcomes).toBe(2970);
  });

  it("calculates every possible river when the turn is already known", () => {
    const result = calculateEquityVsRange(
      ["As", "Kh"],
      ["Kd", "7s", "2c", "9h"],
      "JJ",
    );
    expect(result.runoutsPerCombo).toBe(44);
    expect(result.totalOutcomes).toBe(264);
  });

  it("rejects board and hero card collisions", () => {
    expect(() =>
      calculateEquityVsRange(["As", "Kh"], ["As", "7s", "2c"], "AA"),
    ).toThrow(/не может одновременно/);
  });

  it("rejects ranges fully blocked by known cards", () => {
    expect(() =>
      calculateEquityVsRange(
        ["As", "Ah"],
        ["Ac", "Ad", "2c"],
        "AA",
      ),
    ).toThrow(/не осталось/);
  });
});
