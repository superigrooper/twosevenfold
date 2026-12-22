import { describe, expect, it } from "vitest";
import { potOddsPracticeLevels } from "./pot-odds-practice";

describe("Pot Odds practice library", () => {
  it("contains three levels with gradually increasing question counts", () => {
    expect(potOddsPracticeLevels).toHaveLength(3);
    expect(potOddsPracticeLevels.map((level) => level.questions.length)).toEqual([
      3, 3, 5,
    ]);
  });

  it("sets a reachable passing score for every level", () => {
    for (const level of potOddsPracticeLevels) {
      expect(level.requiredCorrect).toBeGreaterThan(0);
      expect(level.requiredCorrect).toBeLessThanOrEqual(level.questions.length);
    }
  });

  it("provides a valid correct answer and explanation for every scenario", () => {
    for (const level of potOddsPracticeLevels) {
      for (const question of level.questions) {
        expect(question.options.length).toBeGreaterThan(1);
        expect(question.correctAnswer).toBeGreaterThanOrEqual(0);
        expect(question.correctAnswer).toBeLessThan(question.options.length);
        expect(question.explanation.trim().length).toBeGreaterThan(0);
      }
    }
  });
});
