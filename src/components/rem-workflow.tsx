"use client";

import { useState } from "react";

const steps = [
  {
    name: "Range",
    title: "Какой диапазон у соперника?",
    prompt:
      "Какие руки могут дойти до этой линии с учётом позиции, префлоп-действий и действий на текущей улице?",
    placeholder: "Запиши предполагаемый диапазон и почему он реалистичен…",
  },
  {
    name: "Equity",
    title: "Как твоя рука стоит против диапазона?",
    prompt:
      "Оцени эквити не против одной конкретной руки, а против всего предполагаемого диапазона.",
    placeholder:
      "Какие части диапазона ты бьёшь, делишь банк или проигрываешь?…",
  },
  {
    name: "Maximize",
    title: "Как максимизировать результат?",
    prompt:
      "Сравни доступные действия. Какая линия лучше реализует твоё преимущество с учётом будущих улиц?",
    placeholder: "Опиши план и причины выбора…",
  },
];

export default function RemWorkflow() {
  const [activeStep, setActiveStep] = useState(0);
  const [notes, setNotes] = useState(["", "", ""]);
  const step = steps[activeStep];

  const updateNote = (value: string) => {
    setNotes((current) =>
      current.map((note, index) => (index === activeStep ? value : note)),
    );
  };

  return (
    <section className="panel" aria-label="Пошаговый разбор REM">
      <div className="panel-heading">
        <span className="eyebrow">ИНТЕРАКТИВНЫЙ РАЗБОР</span>
        <h2>Три шага анализа</h2>
        <p>
          Пройди каждый этап по порядку. Запиши ход мысли, прежде чем переходить
          к следующему шагу.
        </p>
      </div>
      <nav className="rem-step-list" aria-label="Этапы REM">
        {steps.map((item, index) => (
          <button
            className="rem-step"
            type="button"
            key={item.name}
            aria-current={index === activeStep ? "step" : undefined}
            onClick={() => setActiveStep(index)}
          >
            {index + 1}. {item.name}
          </button>
        ))}
      </nav>
      <div>
        <span className="eyebrow">
          ШАГ {activeStep + 1} ИЗ {steps.length}
        </span>
        <h2>{step.title}</h2>
        <p className="result-detail">{step.prompt}</p>
        <label className="field" htmlFor="rem-note">
          Твои заметки
        </label>
        <textarea
          suppressHydrationWarning
          id="rem-note"
          className="rem-textarea"
          value={notes[activeStep]}
          onChange={(event) => updateNote(event.target.value)}
          placeholder={step.placeholder}
        />
      </div>
      <div className="rem-navigation">
        <button
          className="button button-secondary"
          type="button"
          disabled={activeStep === 0}
          onClick={() => setActiveStep((current) => current - 1)}
        >
          Назад
        </button>
        {activeStep < steps.length - 1 ? (
          <button
            className="button button-primary"
            type="button"
            onClick={() => setActiveStep((current) => current + 1)}
          >
            Следующий шаг
          </button>
        ) : (
          <button
            className="button button-primary"
            type="button"
            onClick={() => {
              setActiveStep(0);
              setNotes(["", "", ""]);
            }}
          >
            Начать новый разбор
          </button>
        )}
      </div>
    </section>
  );
}
