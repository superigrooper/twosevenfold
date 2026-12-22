"use client";

import { useMemo, useState } from "react";
import { calculateSpr, getSprCategory } from "@/lib/poker-math";

const descriptions = {
  low: "Низкий SPR: стек относительно банка неглубокий.",
  medium: "Средний SPR: планируй решения с учётом будущих улиц.",
  high: "Высокий SPR: за спиной остаётся значительный эффективный стек.",
};

export default function SprCalculator() {
  const [stack, setStack] = useState("120");
  const [pot, setPot] = useState("40");

  const result = useMemo(() => {
    const stackValue = Number(stack);
    const potValue = Number(pot);
    if (
      !Number.isFinite(stackValue) ||
      !Number.isFinite(potValue) ||
      stackValue < 0 ||
      potValue <= 0
    ) {
      return null;
    }
    const spr = calculateSpr(stackValue, potValue);
    return { spr, category: getSprCategory(spr) };
  }, [pot, stack]);

  return (
    <section className="calculator-layout" aria-label="Калькулятор SPR">
      <div className="panel">
        <div className="panel-heading">
          <span className="eyebrow">ВВОДНЫЕ ДАННЫЕ</span>
          <h2>На флопе</h2>
          <p>
            Используй эффективный стек — меньший из стеков игроков, которые
            продолжают раздачу.
          </p>
        </div>
        <div className="field-grid">
          <label className="field">
            Эффективный стек
            <input
              suppressHydrationWarning
              type="number"
              min="0"
              step="1"
              value={stack}
              onChange={(event) => setStack(event.target.value)}
              inputMode="decimal"
            />
          </label>
          <label className="field">
            Размер банка
            <input
              suppressHydrationWarning
              type="number"
              min="0.01"
              step="1"
              value={pot}
              onChange={(event) => setPot(event.target.value)}
              inputMode="decimal"
            />
          </label>
        </div>
      </div>
      <div className="result-panel" aria-live="polite">
        <div>
          <span className="result-label">Stack-to-Pot Ratio</span>
          <div className="result-value">
            {result ? result.spr.toFixed(2) : "—"}
          </div>
          {result ? (
            <>
              <span className="eyebrow">
                {result.category === "low"
                  ? "НИЗКИЙ SPR"
                  : result.category === "medium"
                    ? "СРЕДНИЙ SPR"
                    : "ВЫСОКИЙ SPR"}
              </span>
              <p className="result-detail">{descriptions[result.category]}</p>
            </>
          ) : (
            <p className="result-detail">
              Укажи положительный банк и неотрицательный стек.
            </p>
          )}
        </div>
        <p className="result-detail">Формула: эффективный стек ÷ банк.</p>
      </div>
    </section>
  );
}
