"use client";

import { useState } from "react";

const questions = [
  {
    question:
      "В банке 120 фишек после ставки соперника. Тебе нужно заколлировать 30. Какой порог безубыточного колла?",
    options: ["15%", "20%", "25%", "30%"],
    correct: 1,
    explanation:
      "После колла банк составит 150. Делим цену колла 30 на итоговый банк 150 и получаем 20%.",
  },
  {
    question:
      "У тебя 8 чистых аутов на тёрне. Как быстро оценить шанс попасть на ривере?",
    options: ["8%", "12%", "16%", "32%"],
    correct: 2,
    explanation:
      "На тёрне осталась одна карта. По правилу 2 умножаем 8 аутов на 2 и получаем приблизительно 16%.",
  },
  {
    question:
      "Ты насчитал 8 карт для стрита, но 2 из них могут закрыть сопернику флеш. Сколько чистых аутов остаётся против этой части диапазона?",
    options: ["4", "6", "8", "10"],
    correct: 1,
    explanation:
      "Две карты не дают тебе надёжного выигрыша против этой части диапазона. В упрощённом примере остаётся 6 чистых аутов.",
  },
  {
    question:
      "Сколько комбинаций карманных тузов AA остаётся у соперника, если один туз у тебя в руке?",
    options: ["1", "3", "4", "6"],
    correct: 1,
    explanation:
      "Один туз у тебя, значит сопернику доступны три туза. Из трёх карт можно составить три пары: 3 × 2 ÷ 2 = 3 комбинации.",
  },
  {
    question:
      "Ты закрыл слабый флеш, но у соперника может быть старший флеш. Какой риск нужно учитывать?",
    options: [
      "Обратные потенциальные шансы",
      "Только прямые Pot Odds",
      "Дополнительные чистые ауты",
      "Никакого: флеш всегда выигрывает",
    ],
    correct: 0,
    explanation:
      "Это пример Reverse Implied Odds: даже после улучшения можно проиграть больше фишек на следующих улицах.",
  },
];

export default function PotOddsKnowledgeCheck() {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const question = questions[questionIndex];

  const checkAnswer = () => {
    if (selected === null || checked) return;
    setChecked(true);
    if (selected === question.correct) {
      setScore((current) => current + 1);
    }
  };

  const nextQuestion = () => {
    if (questionIndex === questions.length - 1) {
      setFinished(true);
      return;
    }
    setQuestionIndex((current) => current + 1);
    setSelected(null);
    setChecked(false);
  };

  const restart = () => {
    setQuestionIndex(0);
    setSelected(null);
    setChecked(false);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="quiz-panel" aria-live="polite">
        <span className="eyebrow">РЕЗУЛЬТАТ</span>
        <strong className="quiz-score">
          {score} из {questions.length}
        </strong>
        <p>
          {score === questions.length
            ? "Отлично. Базовые понятия усвоены."
            : "Разбери пояснения и повтори вопросы, чтобы закрепить материал."}
        </p>
        <button
          className="button button-primary"
          type="button"
          onClick={restart}
        >
          Повторить проверку
        </button>
      </div>
    );
  }

  return (
    <div className="quiz-panel">
      <div className="quiz-header">
        <span className="eyebrow">
          ВОПРОС {questionIndex + 1} ИЗ {questions.length}
        </span>
        <span className="quiz-progress">Верных ответов: {score}</span>
      </div>
      <h3>{question.question}</h3>
      <div className="quiz-options">
        {question.options.map((option, index) => {
          const isCorrect = checked && index === question.correct;
          const isIncorrect = checked && selected === index && !isCorrect;
          const className = [
            "quiz-option",
            selected === index ? "is-selected" : "",
            isCorrect ? "is-correct" : "",
            isIncorrect ? "is-incorrect" : "",
          ]
            .filter(Boolean)
            .join(" ");

          return (
            <button
              className={className}
              type="button"
              key={option}
              aria-pressed={selected === index}
              disabled={checked}
              onClick={() => setSelected(index)}
            >
              {option}
            </button>
          );
        })}
      </div>
      {checked ? (
        <div className="quiz-feedback" aria-live="polite">
          <strong>
            {selected === question.correct ? "Верно" : "Пока нет"}
          </strong>
          <p>{question.explanation}</p>
        </div>
      ) : null}
      <div className="quiz-actions">
        {checked ? (
          <button
            className="button button-primary"
            type="button"
            onClick={nextQuestion}
          >
            {questionIndex === questions.length - 1
              ? "Показать результат"
              : "Следующий вопрос"}
          </button>
        ) : (
          <button
            className="button button-primary"
            type="button"
            disabled={selected === null}
            onClick={checkAnswer}
          >
            Проверить ответ
          </button>
        )}
      </div>
    </div>
  );
}
