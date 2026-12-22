"use client";

import { useMemo, useState } from "react";
import { calculatePotOdds } from "@/lib/poker-math";

const money = new Intl.NumberFormat("ru-RU", {
  maximumFractionDigits: 2,
});

function formatPercent(value: number): string {
  return new Intl.NumberFormat("ru-RU", {
    style: "percent",
    maximumFractionDigits: 1,
  }).format(value);
}

function formatRatio(value: number): string {
  if (Number.isInteger(value)) return String(value);
  return String(Number(value.toFixed(2)));
}

export default function PotOddsCalculator() {
  const [pot, setPot] = useState("30");
  const [call, setCall] = useState("10");

  const result = useMemo(() => {
    const potValue = Number(pot);
    const callValue = Number(call);
    if (
      !Number.isFinite(potValue) ||
      !Number.isFinite(callValue) ||
      potValue < 0 ||
      callValue < 0 ||
      potValue + callValue <= 0
    ) {
      return null;
    }
    return {
      ...calculatePotOdds(potValue, callValue),
      ratio: callValue > 0 ? potValue / callValue : null,
    };
  }, [call, pot]);

  return (
    <section className="calculator-layout" aria-label="Калькулятор Pot Odds">
      <div className="panel">
        <div className="panel-heading">
          <span className="eyebrow">ИНТЕРАКТИВНЫЙ РАСЧЁТ</span>
          <h2>Цена колла</h2>
          <p>
            Введи банк после ставки соперника и сумму, которую тебе осталось
            доставить. Твоего предположения об эквити пока не требуется.
          </p>
        </div>
        <div className="field-grid">
          <label className="field">
            Банк до твоего колла
            <input
              suppressHydrationWarning
              type="number"
              min="0"
              step="0.5"
              value={pot}
              onChange={(event) => setPot(event.target.value)}
              inputMode="decimal"
            />
          </label>
          <label className="field">
            Сумма колла
            <input
              suppressHydrationWarning
              type="number"
              min="0"
              step="0.5"
              value={call}
              onChange={(event) => setCall(event.target.value)}
              inputMode="decimal"
            />
          </label>
        </div>
      </div>
      <div className="result-panel" aria-live="polite">
        <div>
          <span className="result-label">Текущие Pot Odds</span>
          <div className="result-value">
            {result?.ratio === null || !result
              ? "—"
              : `${formatRatio(result.ratio)} : 1`}
          </div>
          <p className="result-detail">
            {result
              ? `После колла в банке будет ${money.format(result.potAfterCall)}.`
              : "Проверь ввод: итоговый банк должен быть больше нуля."}
          </p>
        </div>
        <div>
          <span className="result-label">Порог безубыточного колла</span>
          <div className="result-value result-value-secondary">
            {result ? formatPercent(result.requiredEquity) : "—"}
          </div>
          <p className="result-detail">
            Это требуемая доля итогового банка, а не оценка силы твоей руки.
            Сравнивать её с эквити будем в следующем учебном блоке.
          </p>
        </div>
      </div>
    </section>
  );
}
