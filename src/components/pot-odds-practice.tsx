"use client";

import { useState } from "react";
import { potOddsPracticeLevels } from "@/lib/pot-odds-practice";

export default function PotOddsPractice() {
  const [activeLevelIndex, setActiveLevelIndex] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answerChecked, setAnswerChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [unlockedThrough, setUnlockedThrough] = useState(0);
  const [levelFinished, setLevelFinished] = useState(false);

  const level = potOddsPracticeLevels[activeLevelIndex];
  const question = level.questions[questionIndex];
  const levelPassed = score >= level.requiredCorrect;
  const isLastLevel = activeLevelIndex === potOddsPracticeLevels.length - 1;

  const openLevel = (index: number) => {
    if (index > unlockedThrough) return;

    setActiveLevelIndex(index);
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setAnswerChecked(false);
    setScore(0);
    setLevelFinished(false);
  };

  const checkAnswer = () => {
    if (selectedAnswer === null || answerChecked) return;

    setAnswerChecked(true);
    if (selectedAnswer === question.correctAnswer) {
      setScore((current) => current + 1);
    }
  };

  const nextQuestion = () => {
    if (!answerChecked) return;

    if (questionIndex === level.questions.length - 1) {
      setLevelFinished(true);
      if (levelPassed) {
        setUnlockedThrough((current) =>
          Math.max(current, activeLevelIndex + 1),
        );
      }
      return;
    }

    setQuestionIndex((current) => current + 1);
    setSelectedAnswer(null);
    setAnswerChecked(false);
  };

  const restartLevel = () => {
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setAnswerChecked(false);
    setScore(0);
    setLevelFinished(false);
  };

  const restartPractice = () => {
    setActiveLevelIndex(0);
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setAnswerChecked(false);
    setScore(0);
    setUnlockedThrough(0);
    setLevelFinished(false);
  };

  return (
    <div
      className="practice-exercise"
      role="group"
      aria-label="Тренировка на практических раздачах"
    >
      <div
        className="practice-levels"
        role="group"
        aria-label="Уровни сложности"
      >
        {potOddsPracticeLevels.map((item, index) => {
          const isActive = index === activeLevelIndex;
          const isCompleted = index < unlockedThrough;
          const className = isActive
            ? "practice-level-button is-active"
            : isCompleted
              ? "practice-level-button is-complete"
              : "practice-level-button";

          return (
            <button
              className={className}
              type="button"
              key={item.id}
              aria-current={isActive ? "step" : undefined}
              aria-label={item.title}
              disabled={index > unlockedThrough}
              onClick={() => openLevel(index)}
            >
              <span className="practice-level-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="practice-level-copy">
                <strong>{item.title}</strong>
                <small>
                  {isCompleted
                    ? "Пройден"
                    : isActive
                      ? "Текущий уровень"
                      : "Закрыт"}
                </small>
              </span>
            </button>
          );
        })}
      </div>

      <div className="practice-workspace">
        <div className="practice-header">
          <div>
            <span className="eyebrow">
              УРОВЕНЬ {String(activeLevelIndex + 1).padStart(2, "0")}
            </span>
            <h3>{level.title}</h3>
            <p>{level.description}</p>
          </div>
          <div className="practice-score" aria-live="polite">
            <strong>{score}</strong>
            <span>верно</span>
          </div>
        </div>

        {!levelFinished ? (
          <>
            <div className="practice-progress-row">
              <span>
                РАЗДАЧА {questionIndex + 1} ИЗ {level.questions.length}
              </span>
              <span>Нужно верно: {level.requiredCorrect}</span>
            </div>
            <div
              className="practice-progress"
              role="progressbar"
              aria-label="Прогресс уровня"
              aria-valuemin={1}
              aria-valuemax={level.questions.length}
              aria-valuenow={questionIndex + 1}
            >
              {level.questions.map((item, index) => (
                <span
                  className={index <= questionIndex ? "is-filled" : ""}
                  key={item.id}
                />
              ))}
            </div>

            <div className="practice-situation">
              <span className="eyebrow">{question.topic}</span>
              <p>{question.situation}</p>
            </div>
            <h4 className="practice-question">{question.title}</h4>
            <p className="practice-prompt">{question.prompt}</p>

            <div className="practice-options">
              {question.options.map((option, index) => {
                const isSelected = selectedAnswer === index;
                const isCorrect =
                  answerChecked && index === question.correctAnswer;
                const isIncorrect = answerChecked && isSelected && !isCorrect;
                const optionClass = isCorrect
                  ? "practice-option is-correct"
                  : isIncorrect
                    ? "practice-option is-incorrect"
                    : isSelected
                      ? "practice-option is-selected"
                      : "practice-option";

                return (
                  <button
                    className={optionClass}
                    type="button"
                    key={option}
                    aria-pressed={isSelected}
                    disabled={answerChecked}
                    onClick={() => setSelectedAnswer(index)}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            {answerChecked ? (
              <div className="practice-feedback" aria-live="polite">
                <strong>
                  {selectedAnswer === question.correctAnswer
                    ? "Верно"
                    : "Разбор ответа"}
                </strong>
                {selectedAnswer !== question.correctAnswer ? (
                  <p className="practice-correct-answer">
                    Правильный ответ: {question.options[question.correctAnswer]}
                  </p>
                ) : null}
                <p>{question.explanation}</p>
              </div>
            ) : null}

            <div className="practice-actions">
              {answerChecked ? (
                <button
                  className="button button-primary"
                  type="button"
                  onClick={nextQuestion}
                >
                  {questionIndex === level.questions.length - 1
                    ? "Завершить уровень"
                    : "Следующая раздача"}
                </button>
              ) : (
                <button
                  className="button button-primary"
                  type="button"
                  disabled={selectedAnswer === null}
                  onClick={checkAnswer}
                >
                  Проверить ответ
                </button>
              )}
            </div>
          </>
        ) : (
          <div className="practice-summary" aria-live="polite">
            <span className="eyebrow">ИТОГ УРОВНЯ</span>
            <strong className="practice-summary-score">
              {score} из {level.questions.length}
            </strong>
            {levelPassed ? (
              <>
                <h4>Уровень пройден</h4>
                <p>
                  Хорошая работа. Следующий уровень открыт. Ошибочные ответы
                  стоит повторить по пояснениям.
                </p>
                {isLastLevel ? (
                  <button
                    className="button button-primary"
                    type="button"
                    onClick={restartPractice}
                  >
                    Пройти практику ещё раз
                  </button>
                ) : (
                  <button
                    className="button button-primary"
                    type="button"
                    onClick={() => openLevel(activeLevelIndex + 1)}
                  >
                    Перейти к следующему уровню
                  </button>
                )}
              </>
            ) : (
              <>
                <h4>Нужно повторить уровень</h4>
                <p>
                  Для перехода нужно правильно решить не менее{" "}
                  {level.requiredCorrect} раздач. Перечитай разборы и попробуй
                  ещё раз.
                </p>
                <button
                  className="button button-primary"
                  type="button"
                  onClick={restartLevel}
                >
                  Повторить уровень
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
