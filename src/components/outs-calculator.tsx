"use client";

import { useMemo, useState } from "react";
import { calculateOutsProbability } from "@/lib/poker-math";

type Street = "flop" | "turn";

const percent = new Intl.NumberFormat("ru-RU", {
  style: "percent",
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

export default function OutsCalculator() {
  const [outs, setOuts] = useState("9");
  const [street, setStreet] = useState<Street>("flop");

  const result = useMemo(() => {
    const count = Number(outs);
    if (!Number.isInteger(count) || count < 0 || count > 20) {
      return null;
    }
    return calculateOutsProbability(count, street === "flop" ? 2 : 1);
  }, [outs, street]);

  return (
    <div className="outs-tool">
      <div className="panel-heading">
        <span className="eyebrow">КАЛЬКУЛЯТОР АУТОВ</span>
        <h3>Оцени шанс попасть в аут</h3>
        <p>
          Укажи число чистых аутов и улицу. Калькулятор покажет точную
          вероятность по числу неизвестных карт и приблизительную оценку по
          правилу 2 и 4.
        </p>
      </div>
      <div className="outs-controls">
        <label className="field">
          Сколько у тебя чистых аутов?
          <input
            suppressHydrationWarning
            aria-label="Количество чистых аутов"
            type="number"
            min="0"
            max="20"
            step="1"
            value={outs}
            onChange={(event) => setOuts(event.target.value)}
            inputMode="numeric"
          />
        </label>
        <fieldset className="field stage-fieldset">
          <legend>Где находишься в раздаче?</legend>
          <div className="stage-switch">
            <button
              className={
                street === "flop" ? "stage-button is-active" : "stage-button"
              }
              type="button"
              aria-pressed={street === "flop"}
              onClick={() => setStreet("flop")}
            >
              Флоп
              <small>2 карты впереди</small>
            </button>
            <button
              className={
                street === "turn" ? "stage-button is-active" : "stage-button"
              }
              type="button"
              aria-pressed={street === "turn"}
              onClick={() => setStreet("turn")}
            >
              Тёрн
              <small>1 карта впереди</small>
            </button>
          </div>
        </fieldset>
      </div>
      {result ? (
        <div className="outs-results" aria-live="polite">
          <div className="outs-result">
            <span className="result-label">
              {street === "flop"
                ? "Точный шанс попасть к риверу"
                : "Точный шанс попасть на ривере"}
            </span>
            <strong>{percent.format(result.exactProbability)}</strong>
          </div>
          <div className="outs-result">
            <span className="result-label">
              Быстрая оценка: правило {street === "flop" ? "4" : "2"}
            </span>
            <strong>{percent.format(result.shortcutProbability)}</strong>
          </div>
        </div>
      ) : (
        <p className="field-note">Введи целое число от 0 до 20.</p>
      )}
    </div>
  );
}
