"use client";

import { useState, type FormEvent } from "react";
import {
  calculateEquityVsRange,
  type EquityVsRangeResult,
  parseCards,
} from "@/lib/equity";
import { calculatePotOdds } from "@/lib/poker-math";

const percent = new Intl.NumberFormat("ru-RU", {
  style: "percent",
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});
const integer = new Intl.NumberFormat("ru-RU");

interface CalculationResult {
  equity: EquityVsRangeResult;
  requiredEquity: number;
  difference: number;
}

export default function EquityVsRangeCalculator() {
  const [hero, setHero] = useState("As Kh");
  const [board, setBoard] = useState("Kd 7s 2c");
  const [range, setRange] = useState("QQ-JJ, 77, 22, KQ");
  const [pot, setPot] = useState("150");
  const [call, setCall] = useState("50");
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [error, setError] = useState("");

  const calculate = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    try {
      const heroCards = parseCards(hero, 2, 2, "Hero");
      const boardCards = parseCards(board, 3, 5, "Борд");
      const potValue = Number(pot);
      const callValue = Number(call);

      if (
        !Number.isFinite(potValue) ||
        !Number.isFinite(callValue) ||
        potValue < 0 ||
        callValue < 0 ||
        potValue + callValue <= 0
      ) {
        throw new Error(
          "Банк и колл должны быть неотрицательными числами, а итоговый банк — больше нуля.",
        );
      }

      const equity = calculateEquityVsRange(heroCards, boardCards, range);
      const requiredEquity = calculatePotOdds(
        potValue,
        callValue,
      ).requiredEquity;

      setResult({
        equity,
        requiredEquity,
        difference: equity.equity - requiredEquity,
      });
    } catch (caughtError) {
      setResult(null);
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : "Не удалось выполнить расчёт. Проверь введённые данные.",
      );
    }
  };

  const comparison =
    result === null
      ? null
      : result.difference > 0.001
        ? "Выше порога"
        : result.difference < -0.001
          ? "Ниже порога"
          : "На уровне порога";

  return (
    <section
      className="equity-calculator"
      aria-label="Калькулятор equity против диапазона"
    >
      <div className="panel-heading">
        <span className="eyebrow">ТОЧНЫЙ ПЕРЕБОР КОМБИНАЦИЙ</span>
        <h2>Посчитай equity против диапазона</h2>
        <p>
          Введи две карты Hero, борд и диапазон соперника. Калькулятор исключит
          невозможные комбинации и переберёт все оставшиеся варианты тёрна и
          ривера.
        </p>
      </div>

      <form className="equity-form" onSubmit={calculate}>
        <div className="equity-fields">
          <label className="field">
            Твои карты
            <input
              autoComplete="off"
              value={hero}
              onChange={(event) => setHero(event.target.value)}
              placeholder="As Kh"
              aria-label="Карты Hero"
            />
            <small>Две карты, например As Kh.</small>
          </label>
          <label className="field">
            Общие карты
            <input
              autoComplete="off"
              value={board}
              onChange={(event) => setBoard(event.target.value)}
              placeholder="Kd 7s 2c"
              aria-label="Карты борда"
            />
            <small>Флоп, тёрн или полный борд: от 3 до 5 карт.</small>
          </label>
          <label className="field equity-range-field">
            Диапазон соперника
            <input
              autoComplete="off"
              value={range}
              onChange={(event) => setRange(event.target.value)}
              placeholder="QQ-JJ, 77, 22, KQ"
              aria-label="Диапазон соперника"
            />
            <small>Комбинации через запятую: QQ+, AKs, AJo+, KQ.</small>
          </label>
        </div>

        <div className="equity-pot-fields">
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
        </div>

        <div className="equity-form-footer">
          <span className="field-note">
            Масти: s — пики, h — черви, d — бубны, c — трефы.
          </span>
          <button className="button button-primary" type="submit">
            Рассчитать equity
          </button>
        </div>
      </form>

      {error ? (
        <p className="equity-error" role="alert">
          {error}
        </p>
      ) : null}

      {result ? (
        <div className="equity-output" aria-live="polite">
          <div className="equity-primary-results">
            <div className="equity-result-card">
              <span className="result-label">Твоё equity</span>
              <strong>{percent.format(result.equity.equity)}</strong>
              <small>Победы + половина делёжек</small>
            </div>
            <div className="equity-result-card">
              <span className="result-label">Порог Pot Odds</span>
              <strong>{percent.format(result.requiredEquity)}</strong>
              <small>Цена колла относительно итогового банка</small>
            </div>
            <div className="equity-result-card">
              <span className="result-label">Разница</span>
              <strong>
                {result.difference > 0 ? "+" : ""}
                {percent.format(result.difference)}
              </strong>
              <small>{comparison}</small>
            </div>
          </div>

          <div className="equity-comparison">
            <strong>{comparison}</strong>
            <p>
              {result.difference > 0.001
                ? "Твоя доля банка против заданного диапазона выше порога прямых Pot Odds."
                : result.difference < -0.001
                  ? "Твоя доля банка против заданного диапазона ниже порога прямых Pot Odds."
                  : "Equity совпадает с порогом прямых Pot Odds: до учёта рейка это точка безубыточности."}
            </p>
          </div>

          <div className="equity-outcomes">
            <div>
              <span className="result-label">Победы</span>
              <strong>{percent.format(result.equity.winRate)}</strong>
            </div>
            <div>
              <span className="result-label">Делёжки</span>
              <strong>{percent.format(result.equity.tieRate)}</strong>
            </div>
            <div>
              <span className="result-label">Поражения</span>
              <strong>{percent.format(result.equity.lossRate)}</strong>
            </div>
          </div>

          <div className="equity-combo-stats">
            <span>
              Комбинаций в диапазоне:{" "}
              <strong>
                {integer.format(result.equity.rangeCombosBeforeBlockers)}
              </strong>
            </span>
            <span>
              Осталось после блокеров:{" "}
              <strong>{integer.format(result.equity.liveRangeCombos)}</strong>
            </span>
            <span>
              Удалено блокерами:{" "}
              <strong>{integer.format(result.equity.removedCombos)}</strong>
            </span>
            <span>
              Перебрано исходов:{" "}
              <strong>{integer.format(result.equity.totalOutcomes)}</strong>
            </span>
          </div>

          <p className="field-note">
            Каждый оставшийся конкретный набор двух карт считается
            равновероятным. Проценты частоты отдельных рук пока не задаются.
            Результат точный для введённого диапазона и всех возможных
            продолжений борда.
          </p>
        </div>
      ) : null}
    </section>
  );
}
