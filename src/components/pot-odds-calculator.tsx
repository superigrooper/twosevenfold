"use client";

import { useMemo, useState } from "react";
import { calculateCallEv, calculatePotOdds } from "@/lib/poker-math";

const money = new Intl.NumberFormat("ru-RU", {
  maximumFractionDigits: 2,
});

function formatPercent(value: number): string {
  return new Intl.NumberFormat("ru-RU", {
    style: "percent",
    maximumFractionDigits: 1,
  }).format(value);
}

export default function PotOddsCalculator() {
  const [pot, setPot] = useState("30");
  const [call, setCall] = useState("10");
  const [equity, setEquity] = useState("30");

  const result = useMemo(() => {
    const potValue = Number(pot);
    const callValue = Number(call);
    const equityValue = Number(equity) / 100;
    if (
      !Number.isFinite(potValue) ||
      !Number.isFinite(callValue) ||
      !Number.isFinite(equityValue) ||
      potValue < 0 ||
      callValue < 0 ||
      equityValue < 0 ||
      equityValue > 1 ||
      potValue + callValue <= 0
    ) {
      return null;
    }
    const odds = calculatePotOdds(potValue, callValue);
    return {
      ...odds,
      callEv: calculateCallEv(potValue, callValue, equityValue),
    };
  }, [call, equity, pot]);

  return (
    <section className="calculator-layout" aria-label="Калькулятор Pot Odds">
      <div className="panel">
        <div className="panel-heading">
          <span className="eyebrow">ВВОДНЫЕ ДАННЫЕ</span>
          <h2>Ситуация перед коллом</h2>
          <p>
            Укажи размер банка, который уже включает ставку соперника, и сумму,
            которую тебе осталось доставить.
          </p>
        </div>
        <div className="field-grid">
          <label className="field">
            Банк до твоего колла
            <input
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
              type="number"
              min="0"
              step="0.5"
              value={call}
              onChange={(event) => setCall(event.target.value)}
              inputMode="decimal"
            />
          </label>
          <label className="field">
            Твоя оценка эквити, %
            <input
              type="number"
              min="0"
              max="100"
              step="1"
              value={equity}
              onChange={(event) => setEquity(event.target.value)}
              inputMode="decimal"
            />
          </label>
        </div>
      </div>
      <div className="result-panel" aria-live="polite">
        <div>
          <span className="result-label">Минимальная эквити для колла</span>
          {result ? (
            <div className="result-value">
              {formatPercent(result.requiredEquity)}
            </div>
          ) : (
            <div className="result-value">—</div>
          )}
          {result ? (
            <p className="result-detail">
              После колла банк составит {money.format(result.potAfterCall)}.
            </p>
          ) : (
            <p className="result-detail">
              Проверь ввод: итоговый банк должен быть больше нуля.
            </p>
          )}
        </div>
        {result && (
          <p className="result-detail">
            EV колла при указанной эквити:{" "}
            <strong>
              {result.callEv >= 0 ? "+" : ""}
              {money.format(result.callEv)}
            </strong>
          </p>
        )}
      </div>
    </section>
  );
}
