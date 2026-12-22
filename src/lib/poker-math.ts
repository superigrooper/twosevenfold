export interface PotOddsResult {
  potBeforeCall: number;
  callAmount: number;
  potAfterCall: number;
  requiredEquity: number;
}

function assertFiniteNonNegative(value: number, label: string): void {
  if (!Number.isFinite(value) || value < 0) {
    throw new RangeError(label + " must be a finite non-negative number");
  }
}

export function calculatePotOdds(
  potBeforeCall: number,
  callAmount: number,
): PotOddsResult {
  assertFiniteNonNegative(potBeforeCall, "potBeforeCall");
  assertFiniteNonNegative(callAmount, "callAmount");

  const potAfterCall = potBeforeCall + callAmount;
  if (potAfterCall <= 0) {
    throw new RangeError("The final pot must be greater than zero");
  }

  return {
    potBeforeCall,
    callAmount,
    potAfterCall,
    requiredEquity: callAmount / potAfterCall,
  };
}

export function calculateCallEv(
  potBeforeCall: number,
  callAmount: number,
  equity: number,
): number {
  assertFiniteNonNegative(potBeforeCall, "potBeforeCall");
  assertFiniteNonNegative(callAmount, "callAmount");
  if (!Number.isFinite(equity) || equity < 0 || equity > 1) {
    throw new RangeError("equity must be between zero and one");
  }

  return equity * (potBeforeCall + callAmount) - callAmount;
}

export type SprCategory = "low" | "medium" | "high";

export function calculateSpr(
  effectiveStack: number,
  potSize: number,
): number {
  assertFiniteNonNegative(effectiveStack, "effectiveStack");
  if (!Number.isFinite(potSize) || potSize <= 0) {
    throw new RangeError("potSize must be greater than zero");
  }
  return effectiveStack / potSize;
}

export function getSprCategory(spr: number): SprCategory {
  if (!Number.isFinite(spr) || spr < 0) {
    throw new RangeError("spr must be finite and non-negative");
  }
  if (spr < 3) return "low";
  if (spr <= 6) return "medium";
  return "high";
}
