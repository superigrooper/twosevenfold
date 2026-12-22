"use client";

import { type FormEvent, useState } from "react";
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
const decimal = new Intl.NumberFormat("ru-RU", {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

const RANKS = [
  "A",
  "K",
  "Q",
  "J",
  "T",
  "9",
  "8",
  "7",
  "6",
  "5",
  "4",
  "3",
  "2",
] as const;

const SUITS = [
  { code: "s", symbol: "♠", label: "Пики", tone: "black" },
  { code: "h", symbol: "♥", label: "Черви", tone: "red" },
  { code: "d", symbol: "♦", label: "Бубны", tone: "red" },
  { code: "c", symbol: "♣", label: "Трефы", tone: "black" },
] as const;

type CardSection = "hero" | "board";
type ActiveSlot = { section: CardSection; index: number };
type CardCode = string;
type CardSlots = (CardCode | null)[];

interface CalculationResult {
  equity: EquityVsRangeResult;
  requiredEquity: number;
  difference: number;
}

function getCardLabel(cardCode: CardCode) {
  const rank = cardCode.slice(0, -1);
  const suit = SUITS.find((item) => item.code === cardCode.slice(-1));
  const rankName: Record<string, string> = {
    A: "туз",
    K: "король",
    Q: "дама",
    J: "валет",
    T: "десятка",
    "9": "девятка",
    "8": "восьмёрка",
    "7": "семёрка",
    "6": "шестёрка",
    "5": "пятёрка",
    "4": "четвёрка",
    "3": "тройка",
    "2": "двойка",
  };

  return `${rankName[rank] ?? rank} ${suit?.label.toLowerCase() ?? ""}`.trim();
}

function getSlotAccessibleName(
  section: CardSection,
  index: number,
  cardCode: CardCode | null,
) {
  const sectionName = section === "hero" ? "Hero" : "Борд";
  return `Выбрать слот ${sectionName} ${index + 1}${cardCode ? `: ${cardCode}` : ": пустой"}`;
}

function CardFace({
  cardCode,
  size = "slot",
}: {
  cardCode: CardCode;
  size?: "slot" | "picker";
}) {
  const rank = cardCode.slice(0, -1);
  const suit = SUITS.find((item) => item.code === cardCode.slice(-1));

  if (!suit) {
    return null;
  }

  const displayRank = rank === "T" ? "10" : rank;

  return (
    <span
      className={`playing-card ${suit.tone === "red" ? "is-red" : "is-black"} ${size === "picker" ? "playing-card-picker" : ""}`}
      aria-hidden="true"
    >
      <span className="playing-card-corner">
        <span>{displayRank}</span>
        <span>{suit.symbol}</span>
      </span>
      <span className="playing-card-center">{suit.symbol}</span>
      <span className="playing-card-corner playing-card-corner-bottom">
        <span>{displayRank}</span>
        <span>{suit.symbol}</span>
      </span>
    </span>
  );
}

export default function EquityVsRangeCalculator() {
  const [heroCards, setHeroCards] = useState<CardSlots>(["As", "Kh"]);
  const [boardCards, setBoardCards] = useState<CardSlots>(["Kd", "7s", "2c"]);
  const [activeSlot, setActiveSlot] = useState<ActiveSlot>({
    section: "hero",
    index: 0,
  });
  const [activeSuit, setActiveSuit] =
    useState<(typeof SUITS)[number]["code"]>("s");
  const [range, setRange] = useState("QQ-JJ, 77, 22, KQ");
  const [pot, setPot] = useState("150");
  const [call, setCall] = useState("50");
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [error, setError] = useState("");

  const activeCard =
    activeSlot.section === "hero"
      ? heroCards[activeSlot.index]
      : boardCards[activeSlot.index];

  const usedCards = [...heroCards, ...boardCards].filter(
    (card): card is CardCode => card !== null && card !== activeCard,
  );

  const selectCard = (cardCode: CardCode) => {
    if (usedCards.includes(cardCode)) {
      return;
    }

    const nextHero = [...heroCards];
    const nextBoard = [...boardCards];

    if (activeSlot.section === "hero") {
      nextHero[activeSlot.index] = cardCode;
    } else {
      nextBoard[activeSlot.index] = cardCode;
    }

    setHeroCards(nextHero);
    setBoardCards(nextBoard);

    const targets: ActiveSlot[] = [
      { section: "hero", index: 0 },
      { section: "hero", index: 1 },
      ...nextBoard.map((_, index) => ({ section: "board" as const, index })),
    ];
    const currentTargetIndex = targets.findIndex(
      (target) =>
        target.section === activeSlot.section &&
        target.index === activeSlot.index,
    );
    setActiveSlot(targets[(currentTargetIndex + 1) % targets.length]);
    setResult(null);
    setError("");
  };

  const addBoardCard = () => {
    if (boardCards.length >= 5) {
      return;
    }

    const nextIndex = boardCards.length;
    setBoardCards([...boardCards, null]);
    setActiveSlot({ section: "board", index: nextIndex });
    setResult(null);
    setError("");
  };

  const removeLastBoardCard = () => {
    if (boardCards.length <= 3) {
      return;
    }

    const nextBoard = boardCards.slice(0, -1);
    setBoardCards(nextBoard);

    if (
      activeSlot.section === "board" &&
      activeSlot.index >= nextBoard.length
    ) {
      setActiveSlot({ section: "board", index: nextBoard.length - 1 });
    }

    setResult(null);
    setError("");
  };

  const calculate = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    try {
      const selectedHeroCards = heroCards.filter(
        (card): card is CardCode => card !== null,
      );
      const selectedBoardCards = boardCards.filter(
        (card): card is CardCode => card !== null,
      );

      if (selectedHeroCards.length !== 2) {
        throw new Error("Выбери обе карты Hero.");
      }

      if (
        selectedBoardCards.length !== boardCards.length ||
        selectedBoardCards.length < 3
      ) {
        throw new Error("Выбери все карты борда: минимум три.");
      }

      const parsedHeroCards = parseCards(
        selectedHeroCards.join(" "),
        2,
        2,
        "Hero",
      );
      const parsedBoardCards = parseCards(
        selectedBoardCards.join(" "),
        3,
        5,
        "Борд",
      );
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

      const equity = calculateEquityVsRange(
        parsedHeroCards,
        parsedBoardCards,
        range,
      );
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

  const updateRange = (value: string) => {
    setRange(value);
    setResult(null);
    setError("");
  };

  const updatePot = (value: string) => {
    setPot(value);
    setResult(null);
    setError("");
  };

  const updateCall = (value: string) => {
    setCall(value);
    setResult(null);
    setError("");
  };

  return (
    <section
      className="equity-calculator"
      aria-label="Калькулятор equity против диапазона"
    >
      <div className="panel-heading">
        <span className="eyebrow">ТОЧНЫЙ ПЕРЕБОР КОМБИНАЦИЙ</span>
        <h2>Посчитай equity против диапазона</h2>
        <p>
          Собери раздачу с помощью карт, задай диапазон соперника и сравни своё
          equity с порогом Pot Odds.
        </p>
      </div>

      <form className="equity-form" onSubmit={calculate}>
        <fieldset className="equity-card-table">
          <legend className="equity-card-table-legend">Карты в раздаче</legend>

          <div className="equity-card-zone">
            <div className="equity-zone-heading">
              <strong>Hero</strong>
              <span>Твои карты</span>
            </div>
            <div className="equity-card-slots">
              {heroCards.map((cardCode, index) => {
                const isActive =
                  activeSlot.section === "hero" && activeSlot.index === index;

                return (
                  <button
                    key={index === 0 ? "hero-card-one" : "hero-card-two"}
                    type="button"
                    className={
                      isActive
                        ? "equity-card-slot is-active"
                        : "equity-card-slot"
                    }
                    aria-label={getSlotAccessibleName("hero", index, cardCode)}
                    aria-pressed={isActive}
                    onClick={() => setActiveSlot({ section: "hero", index })}
                  >
                    {cardCode ? (
                      <CardFace cardCode={cardCode} />
                    ) : (
                      <span className="equity-card-placeholder">+</span>
                    )}
                    <span className="equity-slot-number">{index + 1}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="equity-card-zone equity-board-zone">
            <div className="equity-zone-heading">
              <strong>Борд</strong>
              <span>{boardCards.length} из 5 карт</span>
            </div>
            <div className="equity-card-slots">
              {boardCards.map((cardCode, index) => {
                const isActive =
                  activeSlot.section === "board" && activeSlot.index === index;
                const streetName =
                  index < 3 ? "Флоп" : index === 3 ? "Тёрн" : "Ривер";

                return (
                  <button
                    key={
                      index === 0
                        ? "board-flop-one"
                        : index === 1
                          ? "board-flop-two"
                          : index === 2
                            ? "board-flop-three"
                            : index === 3
                              ? "board-turn"
                              : "board-river"
                    }
                    type="button"
                    className={
                      isActive
                        ? "equity-card-slot is-active"
                        : "equity-card-slot"
                    }
                    aria-label={getSlotAccessibleName("board", index, cardCode)}
                    aria-pressed={isActive}
                    onClick={() => setActiveSlot({ section: "board", index })}
                  >
                    {cardCode ? (
                      <CardFace cardCode={cardCode} />
                    ) : (
                      <span className="equity-card-placeholder">+</span>
                    )}
                    <span className="equity-slot-number">{streetName}</span>
                  </button>
                );
              })}
            </div>
            <div className="equity-board-actions">
              {boardCards.length < 5 ? (
                <button
                  className="equity-text-button"
                  type="button"
                  onClick={addBoardCard}
                >
                  + Добавить {boardCards.length === 3 ? "тёрн" : "ривер"}
                </button>
              ) : null}
              {boardCards.length > 3 ? (
                <button
                  className="equity-text-button"
                  type="button"
                  onClick={removeLastBoardCard}
                >
                  Убрать последнюю карту
                </button>
              ) : null}
            </div>
          </div>
        </fieldset>

        <div className="equity-deck">
          <div className="equity-deck-heading">
            <div>
              <span className="eyebrow">ВЫБОР КАРТЫ</span>
              <strong>Колода</strong>
            </div>
            <span className="equity-deck-instruction" aria-live="polite">
              {activeSlot.section === "hero" ? "Hero" : "Борд"} · слот{" "}
              {activeSlot.index + 1}
            </span>
          </div>

          <fieldset className="equity-suit-tabs">
            <legend className="equity-suit-legend">Выбор масти</legend>
            {SUITS.map((suit) => (
              <button
                key={suit.code}
                type="button"
                className={
                  activeSuit === suit.code
                    ? "equity-suit-button is-active"
                    : "equity-suit-button"
                }
                aria-label={suit.label}
                aria-pressed={activeSuit === suit.code}
                onClick={() => setActiveSuit(suit.code)}
              >
                <span
                  className={
                    suit.tone === "red"
                      ? "equity-suit-symbol is-red"
                      : "equity-suit-symbol"
                  }
                  aria-hidden="true"
                >
                  {suit.symbol}
                </span>
                <span>{suit.label}</span>
              </button>
            ))}
          </fieldset>

          <div className="equity-deck-cards">
            {RANKS.map((rank) => {
              const cardCode = `${rank}${activeSuit}`;
              const isUsed = usedCards.includes(cardCode);

              return (
                <button
                  key={cardCode}
                  type="button"
                  className="equity-deck-card"
                  aria-label={`Выбрать карту ${cardCode}`}
                  title={`Выбрать ${getCardLabel(cardCode)}`}
                  disabled={isUsed}
                  onClick={() => selectCard(cardCode)}
                >
                  <CardFace cardCode={cardCode} size="picker" />
                </button>
              );
            })}
          </div>
          <p className="equity-deck-note">
            Нажми на слот, затем выбери карту. Уже использованные карты
            недоступны для выбора.
          </p>
        </div>

        <div className="equity-fields">
          <label className="field equity-range-field">
            Диапазон соперника
            <input
              autoComplete="off"
              value={range}
              onChange={(event) => updateRange(event.target.value)}
              placeholder="QQ-JJ, 77, 22, KQ"
              aria-label="Диапазон соперника"
            />
            <small>
              Комбинации через запятую: QQ+, AKs, AJo+. Частоту задавай через @:
              AKs@100%, AKo@25%. Без @ используется 100%.
            </small>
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
              onChange={(event) => updatePot(event.target.value)}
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
              onChange={(event) => updateCall(event.target.value)}
              inputMode="decimal"
            />
          </label>
        </div>

        <div className="equity-form-footer">
          <span className="field-note">
            Выбери флоп, тёрн или ривер. Масти на картах показаны символами.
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
              Вес до блокеров:{" "}
              <strong>
                {decimal.format(result.equity.rangeWeightBeforeBlockers)}
              </strong>
            </span>
            <span>
              Вес после блокеров:{" "}
              <strong>{decimal.format(result.equity.liveRangeWeight)}</strong>
            </span>
            <span>
              Частичных комбинаций:{" "}
              <strong>
                {integer.format(result.equity.partiallyWeightedCombos)}
              </strong>
            </span>
            <span>
              Перебрано исходов:{" "}
              <strong>{integer.format(result.equity.totalOutcomes)}</strong>
            </span>
          </div>

          <p className="field-note">
            Частота задаёт, как часто конкретная рука входит в диапазон: 100% —
            всегда, 50% — в половине случаев. Вес каждой комбинации учитывается
            при усреднении equity. Без указанной частоты используется 100%; все
            возможные продолжения борда по-прежнему перебираются точно.
          </p>
        </div>
      ) : null}
    </section>
  );
}
