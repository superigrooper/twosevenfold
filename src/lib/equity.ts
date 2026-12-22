const RANKS = "23456789TJQKA";
const SUITS = "cdhs";
const MAX_LIVE_COMBOS = 500;
const HAND_SCORE_BASE = 15;
const HAND_SCORE_RANGE = HAND_SCORE_BASE ** 5;

export type PokerCard = string;
export type CardCombo = readonly [PokerCard, PokerCard];
type SuitMode = "suited" | "offsuit" | "any";

export interface EquityVsRangeResult {
  equity: number;
  winRate: number;
  tieRate: number;
  lossRate: number;
  wins: number;
  ties: number;
  losses: number;
  totalOutcomes: number;
  weightedOutcomes: number;
  rangeCombosBeforeBlockers: number;
  liveRangeCombos: number;
  removedCombos: number;
  rangeWeightBeforeBlockers: number;
  liveRangeWeight: number;
  removedRangeWeight: number;
  partiallyWeightedCombos: number;
  runoutsPerCombo: number;
}

const FULL_DECK: PokerCard[] = RANKS.split("").flatMap((rank) =>
  SUITS.split("").map((suit) => rank + suit),
);

function rankValue(card: PokerCard): number {
  return RANKS.indexOf(card[0]) + 2;
}

function cardSuit(card: PokerCard): string {
  return card[1];
}

export function parseCards(
  value: string,
  minCount: number,
  maxCount: number,
  label: string,
): PokerCard[] {
  const tokens = value
    .trim()
    .split(/[\s,]+/)
    .filter(Boolean);
  if (
    tokens.length < minCount ||
    tokens.length > maxCount ||
    (minCount === maxCount && tokens.length !== minCount)
  ) {
    const expected =
      minCount === maxCount ? String(minCount) : `${minCount}–${maxCount}`;
    throw new Error(`${label}: укажи ${expected} карты, например As Kh.`);
  }

  const cards = tokens.map((token) => {
    const normalized = token.toLowerCase();
    const card =
      normalized.length === 2
        ? `${normalized[0].toUpperCase()}${normalized[1]}`
        : "";
    if (
      card.length !== 2 ||
      !RANKS.includes(card[0]) ||
      !SUITS.includes(card[1])
    ) {
      throw new Error(
        `${label}: карта "${token}" записана неверно. Используй формат As, Kd, 7h или 2c.`,
      );
    }
    return card;
  });

  if (new Set(cards).size !== cards.length) {
    throw new Error(`${label}: одна и та же карта указана несколько раз.`);
  }

  return cards;
}

function makeCombos(
  highRank: string,
  lowRank: string,
  mode: SuitMode,
): CardCombo[] {
  const combos: CardCombo[] = [];

  if (highRank === lowRank) {
    for (let first = 0; first < SUITS.length; first += 1) {
      for (let second = first + 1; second < SUITS.length; second += 1) {
        combos.push([highRank + SUITS[first], lowRank + SUITS[second]]);
      }
    }
    return combos;
  }

  if (mode !== "offsuit") {
    for (const suit of SUITS) {
      combos.push([highRank + suit, lowRank + suit]);
    }
  }

  if (mode !== "suited") {
    for (const highSuit of SUITS) {
      for (const lowSuit of SUITS) {
        if (highSuit !== lowSuit) {
          combos.push([highRank + highSuit, lowRank + lowSuit]);
        }
      }
    }
  }

  return combos;
}

function rankIndex(rank: string): number {
  return RANKS.indexOf(rank);
}

function expandRangeToken(token: string): CardCombo[] {
  let match = token.match(/^([2-9TJQKA])\1\+$/);
  if (match) {
    const start = rankIndex(match[1]);
    return RANKS.slice(start)
      .split("")
      .flatMap((rank) => makeCombos(rank, rank, "any"));
  }

  match = token.match(/^([2-9TJQKA])\1-([2-9TJQKA])\2$/);
  if (match) {
    const start = rankIndex(match[1]);
    const end = rankIndex(match[2]);
    if (start < end) {
      throw new Error(
        `Диапазон "${token}" должен идти от старшей пары к младшей.`,
      );
    }
    return RANKS.slice(end, start + 1)
      .split("")
      .reverse()
      .flatMap((rank) => makeCombos(rank, rank, "any"));
  }

  match = token.match(/^([2-9TJQKA])\1$/);
  if (match) {
    return makeCombos(match[1], match[1], "any");
  }

  match = token.match(
    /^([2-9TJQKA])([2-9TJQKA])([so])?-([2-9TJQKA])([2-9TJQKA])([so]?)$/,
  );
  if (match) {
    const highRank = match[1];
    const startLow = match[2];
    const startSuit = match[3] ?? "";
    const endHigh = match[4];
    const endLow = match[5];
    const endSuit = match[6];
    if (highRank !== endHigh || startSuit !== endSuit) {
      throw new Error(
        `В диапазоне "${token}" должны совпадать старшая карта и обозначение масти.`,
      );
    }
    const start = rankIndex(startLow);
    const end = rankIndex(endLow);
    const high = rankIndex(highRank);
    if (start <= end || start >= high) {
      throw new Error(`Диапазон "${token}" записан в неверном порядке.`);
    }
    const mode: SuitMode =
      startSuit === "s" ? "suited" : startSuit === "o" ? "offsuit" : "any";
    const combos: CardCombo[] = [];
    for (let low = start; low >= end; low -= 1) {
      combos.push(...makeCombos(highRank, RANKS[low], mode));
    }
    return combos;
  }

  match = token.match(/^([2-9TJQKA])([2-9TJQKA])([so])?\+$/);
  if (match) {
    const highRank = match[1];
    const startLow = match[2];
    const suffix = match[3];
    const start = rankIndex(startLow);
    const high = rankIndex(highRank);
    if (start >= high) {
      throw new Error(`Диапазон "${token}" записан в неверном порядке.`);
    }
    const mode: SuitMode =
      suffix === "s" ? "suited" : suffix === "o" ? "offsuit" : "any";
    const combos: CardCombo[] = [];
    for (let low = start; low < high; low += 1) {
      combos.push(...makeCombos(highRank, RANKS[low], mode));
    }
    return combos;
  }

  match = token.match(/^([2-9TJQKA])([2-9TJQKA])([so])?$/);
  if (match) {
    const firstRank = match[1];
    const secondRank = match[2];
    const suffix = match[3];
    if (firstRank === secondRank) {
      throw new Error(`Карманная пара "${token}" записана неверно.`);
    }
    if (rankIndex(firstRank) < rankIndex(secondRank)) {
      throw new Error(
        `В руке "${token}" сначала указывай старшую карту, например AKs.`,
      );
    }
    const mode: SuitMode =
      suffix === "s" ? "suited" : suffix === "o" ? "offsuit" : "any";
    return makeCombos(firstRank, secondRank, mode);
  }

  throw new Error(
    `Не удалось разобрать "${token}". Используй пары (QQ+), suited (AKs), offsuit (AKo) или полный тип (AK).`,
  );
}

function comboKey(combo: CardCombo): string {
  return [...combo].sort().join("");
}


export interface WeightedCardCombo {
  combo: CardCombo;
  weight: number;
}

export function parseWeightedRangeNotation(
  value: string,
): WeightedCardCombo[] {
  const tokens = value
    .split(",")
    .map((token) => token.trim())
    .filter(Boolean);
  if (tokens.length === 0) {
    throw new Error("Укажи диапазон соперника, например QQ+, AJs+, KQo.");
  }

  const uniqueCombos = new Map<string, WeightedCardCombo>();
  for (const token of tokens) {
    let handNotation = token;
    let weight = 1;
    if (token.includes("@")) {
      const match = token.match(/^(.*?)@(\d+(?:\.\d+)?)%$/);
      if (!match || !match[1]) {
        throw new Error(
          `Частота в записи "${token}" должна иметь формат @50% или @12.5%.`,
        );
      }
      const percentage = Number(match[2]);
      if (!Number.isFinite(percentage) || percentage <= 0 || percentage > 100) {
        throw new Error(
          `Частота для "${match[1]}" должна быть больше 0% и не превышать 100%.`,
        );
      }
      handNotation = match[1].trim();
      weight = percentage / 100;
    }

    const combos = expandRangeToken(handNotation);
    for (const combo of combos) {
      const key = comboKey(combo);
      const existing = uniqueCombos.get(key);
      if (existing && Math.abs(existing.weight - weight) > 1e-9) {
        throw new Error(
          `Комбинация "${key}" входит в диапазон с разными частотами. Убери пересечение или укажи для неё одну частоту.`,
        );
      }
      uniqueCombos.set(key, { combo, weight });
    }
  }

  return Array.from(uniqueCombos.values());
}

export function parseRangeNotation(value: string): CardCombo[] {
  return parseWeightedRangeNotation(value).map(({ combo }) => combo);
}

function straightHigh(ranks: number[]): number {
  const unique = new Set(ranks);
  if (unique.has(14)) unique.add(1);

  for (let high = 14; high >= 5; high -= 1) {
    if (
      unique.has(high) &&
      unique.has(high - 1) &&
      unique.has(high - 2) &&
      unique.has(high - 3) &&
      unique.has(high - 4)
    ) {
      return high;
    }
  }
  return 0;
}

function encodeHand(category: number, kickers: number[]): number {
  let score = category * HAND_SCORE_RANGE;
  for (let index = 0; index < 5; index += 1) {
    score += (kickers[index] ?? 0) * HAND_SCORE_BASE ** (4 - index);
  }
  return score;
}

function evaluateSeven(cards: PokerCard[]): number {
  const counts = new Array<number>(15).fill(0);
  const suitRanks = new Map<string, number[]>();
  const ranks: number[] = [];

  for (const card of cards) {
    const rank = rankValue(card);
    const suit = cardSuit(card);
    counts[rank] += 1;
    ranks.push(rank);
    const values = suitRanks.get(suit) ?? [];
    values.push(rank);
    suitRanks.set(suit, values);
  }

  for (const values of suitRanks.values()) {
    if (values.length >= 5) {
      const high = straightHigh(values);
      if (high) return encodeHand(8, [high]);
    }
  }

  const quads: number[] = [];
  const trips: number[] = [];
  const pairs: number[] = [];
  for (let rank = 14; rank >= 2; rank -= 1) {
    if (counts[rank] === 4) quads.push(rank);
    if (counts[rank] >= 3) trips.push(rank);
    if (counts[rank] >= 2) pairs.push(rank);
  }

  if (quads.length > 0) {
    const kicker = ranks
      .filter((rank) => rank !== quads[0])
      .reduce((best, rank) => Math.max(best, rank), 0);
    return encodeHand(7, [quads[0], kicker]);
  }

  if (trips.length > 0) {
    const pair = pairs.find((rank) => rank !== trips[0]);
    if (pair !== undefined) return encodeHand(6, [trips[0], pair]);
  }

  for (const values of suitRanks.values()) {
    if (values.length >= 5) {
      const flushRanks = [...values].sort((a, b) => b - a).slice(0, 5);
      return encodeHand(5, flushRanks);
    }
  }

  const straight = straightHigh(ranks);
  if (straight) return encodeHand(4, [straight]);

  if (trips.length > 0) {
    const kickers = ranks
      .filter((rank) => rank !== trips[0])
      .sort((a, b) => b - a);
    return encodeHand(3, [trips[0], ...kickers.slice(0, 2)]);
  }

  if (pairs.length >= 2) {
    const highPair = pairs[0];
    const lowPair = pairs[1];
    const kicker = ranks
      .filter((rank) => rank !== highPair && rank !== lowPair)
      .reduce((best, rank) => Math.max(best, rank), 0);
    return encodeHand(2, [highPair, lowPair, kicker]);
  }

  if (pairs.length === 1) {
    const kickers = ranks
      .filter((rank) => rank !== pairs[0])
      .sort((a, b) => b - a);
    return encodeHand(1, [pairs[0], ...kickers.slice(0, 3)]);
  }

  return encodeHand(0, [...ranks].sort((a, b) => b - a).slice(0, 5));
}

export function calculateEquityVsRange(
  heroCards: readonly PokerCard[],
  boardCards: readonly PokerCard[],
  rangeNotation: string,
): EquityVsRangeResult {
  if (heroCards.length !== 2) {
    throw new Error("У Hero должны быть ровно две карты.");
  }
  if (boardCards.length < 3 || boardCards.length > 5) {
    throw new Error("Для расчёта укажи флоп, тёрн или полный борд (3–5 карт).");
  }

  const knownCards = [...heroCards, ...boardCards];
  if (new Set(knownCards).size !== knownCards.length) {
    throw new Error("Одна карта не может одновременно быть в руке и на борде.");
  }

  const allCombos = parseWeightedRangeNotation(rangeNotation);
  const known = new Set(knownCards);
  const liveCombos = allCombos.filter(
    ({ combo: [first, second] }) => !known.has(first) && !known.has(second),
  );

  if (liveCombos.length === 0) {
    throw new Error(
      "После учёта твоих карт и борда в диапазоне не осталось возможных комбинаций.",
    );
  }
  if (liveCombos.length > MAX_LIVE_COMBOS) {
    throw new Error(
      `В диапазоне осталось ${liveCombos.length} комбинаций. Для точного расчёта сузь его до ${MAX_LIVE_COMBOS} комбинаций или меньше.`,
    );
  }

  const rangeWeightBeforeBlockers = allCombos.reduce(
    (total, entry) => total + entry.weight,
    0,
  );
  const liveRangeWeight = liveCombos.reduce(
    (total, entry) => total + entry.weight,
    0,
  );
  const missingCards = 5 - boardCards.length;
  let wins = 0;
  let ties = 0;
  let losses = 0;
  let totalOutcomes = 0;
  let weightedWins = 0;
  let weightedTies = 0;
  let weightedLosses = 0;
  let weightedOutcomes = 0;

  const heroEvaluationCards = [
    ...heroCards,
    ...boardCards,
    ...new Array<string>(missingCards).fill("2c"),
  ];
  const villainEvaluationCards = [
    "2c",
    "2d",
    ...boardCards,
    ...new Array<string>(missingCards).fill("2c"),
  ];

  for (const entry of liveCombos) {
    const [firstCard, secondCard] = entry.combo;
    const { weight } = entry;
    villainEvaluationCards[0] = firstCard;
    villainEvaluationCards[1] = secondCard;

    const used = new Set([...knownCards, firstCard, secondCard]);
    const remaining = FULL_DECK.filter((card) => !used.has(card));

    const compareOutcome = () => {
      const heroScore = evaluateSeven(heroEvaluationCards);
      const villainScore = evaluateSeven(villainEvaluationCards);
      totalOutcomes += 1;
      weightedOutcomes += weight;
      if (heroScore > villainScore) {
        wins += 1;
        weightedWins += weight;
      } else if (heroScore < villainScore) {
        losses += 1;
        weightedLosses += weight;
      } else {
        ties += 1;
        weightedTies += weight;
      }
    };

    if (missingCards === 0) {
      compareOutcome();
    } else if (missingCards === 1) {
      for (let first = 0; first < remaining.length; first += 1) {
        heroEvaluationCards[6] = remaining[first];
        villainEvaluationCards[6] = remaining[first];
        compareOutcome();
      }
    } else {
      for (let first = 0; first < remaining.length; first += 1) {
        heroEvaluationCards[5] = remaining[first];
        villainEvaluationCards[5] = remaining[first];
        for (let second = first + 1; second < remaining.length; second += 1) {
          heroEvaluationCards[6] = remaining[second];
          villainEvaluationCards[6] = remaining[second];
          compareOutcome();
        }
      }
    }
  }

  return {
    equity: (weightedWins + weightedTies / 2) / weightedOutcomes,
    winRate: weightedWins / weightedOutcomes,
    tieRate: weightedTies / weightedOutcomes,
    lossRate: weightedLosses / weightedOutcomes,
    wins,
    ties,
    losses,
    totalOutcomes,
    weightedOutcomes,
    rangeCombosBeforeBlockers: allCombos.length,
    liveRangeCombos: liveCombos.length,
    removedCombos: allCombos.length - liveCombos.length,
    rangeWeightBeforeBlockers,
    liveRangeWeight,
    removedRangeWeight: rangeWeightBeforeBlockers - liveRangeWeight,
    partiallyWeightedCombos: liveCombos.filter((entry) => entry.weight < 1)
      .length,
    runoutsPerCombo: totalOutcomes / liveCombos.length,
  };
}
