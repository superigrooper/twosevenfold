"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { combinations } from "@/data/hand-combinations";
import type { HandbookSectionId } from "@/data/poker-terms";
import { handbookSections, termCategories, terms } from "@/data/poker-terms";

type ReferenceView = "terms" | "combinations";

export default function ReferencePage() {
  const [activeSection, setActiveSection] =
    useState<HandbookSectionId>("basics");
  const [activeView, setActiveView] = useState<ReferenceView>("terms");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const section =
    handbookSections.find((item) => item.id === activeSection) ??
    handbookSections[0];
  const currentTerms = terms.filter((item) => item.section === activeSection);
  const categories = termCategories[activeSection];
  const normalizedQuery = query.trim().toLocaleLowerCase("ru");

  const filteredTerms = useMemo(
    () =>
      currentTerms.filter((term) => {
        const matchesCategory =
          category === "all" || term.category === category;
        const searchable = [
          term.title,
          term.english,
          term.descr,
          term.formula ?? "",
          term.example ?? "",
          term.note ?? "",
          term.keywords ?? "",
          ...(term.details ?? []),
        ]
          .join(" ")
          .toLocaleLowerCase("ru");

        return matchesCategory && searchable.includes(normalizedQuery);
      }),
    [category, currentTerms, normalizedQuery],
  );

  const visibleCategories = categories.filter(
    (item) =>
      item.id !== "all" &&
      filteredTerms.some((term) => term.category === item.id),
  );

  return (
    <main className="shell main-content learning-page">
      <Link className="back-link" href="/">
        ← На главную
      </Link>
      <section className="page-intro">
        <span className="eyebrow">ПОКЕРНАЯ БАЗА ЗНАНИЙ</span>
        <h1>Справочник игрока</h1>
        <p>
          Термины, математические понятия, комбинации и правила покерных
          дисциплин. Используй справочник для повторения материала и переходи к
          интерактивным тренировкам, чтобы закрепить понимание на практике.
        </p>
      </section>

      <nav className="lesson-nav" aria-label="Справочные разделы">
        <button
          className="button button-secondary"
          type="button"
          aria-pressed={activeView === "terms"}
          onClick={() => setActiveView("terms")}
        >
          Понятия и термины
        </button>
        <button
          className="button button-secondary"
          type="button"
          aria-pressed={activeView === "combinations"}
          onClick={() => setActiveView("combinations")}
        >
          Комбинации
        </button>
        <Link className="button button-secondary" href="/reference/rules">
          Правила покера
        </Link>
      </nav>

      {activeView === "terms" ? (
        <section className="lesson-panel">
          <div className="section-heading">
            <div>
              <span className="eyebrow">СЛОВАРЬ</span>
              <h2>{section.label}</h2>
            </div>
            <span className="section-count">{currentTerms.length} ТЕМ</span>
          </div>
          <p className="result-detail">{section.description}</p>

          <nav className="lesson-nav" aria-label="Разделы словаря">
            {handbookSections.map((item) => (
              <button
                className="button button-secondary"
                type="button"
                key={item.id}
                aria-pressed={activeSection === item.id}
                onClick={() => {
                  setActiveSection(item.id);
                  setCategory("all");
                  setQuery("");
                }}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <label className="field">
            Поиск по термину или определению
            <input
              data-testid="handbook-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Например: эквити, рейк, аддон, ICM..."
            />
          </label>

          <nav className="lesson-nav" aria-label="Категории словаря">
            {categories.map((item) => (
              <button
                className="button button-secondary"
                type="button"
                key={item.id}
                aria-pressed={category === item.id}
                onClick={() => setCategory(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <p className="field-note" aria-live="polite">
            Найдено тем: {filteredTerms.length} из {currentTerms.length}
          </p>

          {filteredTerms.length === 0 ? (
            <div className="learning-note">
              <strong>Ничего не найдено</strong>
              <p>Измени поисковый запрос или сбрось выбранную категорию.</p>
              <button
                className="button button-secondary"
                type="button"
                onClick={() => {
                  setQuery("");
                  setCategory("all");
                }}
              >
                Сбросить поиск
              </button>
            </div>
          ) : (
            <div
              data-testid="handbook-terms"
              className="grid gap-3 md:grid-cols-2"
            >
              {visibleCategories.map((item) => (
                <section
                  className="md:col-span-2"
                  key={item.id}
                  aria-label={item.label}
                >
                  <h3 className="mb-3 border-l-2 border-[var(--ru-color-accent)] pl-3 text-lg font-semibold">
                    {item.label}
                  </h3>
                  <div className="grid gap-3 md:grid-cols-2">
                    {filteredTerms
                      .filter((term) => term.category === item.id)
                      .map((term) => (
                        <article
                          className="lesson-mini-card"
                          data-testid="handbook-term-card"
                          key={term.english}
                        >
                          <div>
                            <strong>{term.title}</strong>
                            <span className="ml-2 text-xs text-[var(--ru-color-text-subtle)]">
                              {term.english}
                            </span>
                          </div>
                          <p>{term.descr}</p>
                          {term.details?.map((detail) => (
                            <p key={detail}>{detail}</p>
                          ))}
                          {term.formula && (
                            <div className="formula-row">
                              <span>Формула</span>
                              <strong>{term.formula}</strong>
                            </div>
                          )}
                          {term.example && (
                            <p>
                              <strong>Пример. </strong>
                              {term.example}
                            </p>
                          )}
                          {term.note && (
                            <p className="field-note">{term.note}</p>
                          )}
                        </article>
                      ))}
                  </div>
                </section>
              ))}
            </div>
          )}
          <p className="field-note">
            Термины помогают понять общую логику игры, но не заменяют правила
            конкретного стола или регламент турнира.
          </p>
        </section>
      ) : (
        <section className="lesson-panel" aria-label="Покерные комбинации">
          <div className="section-heading">
            <div>
              <span className="eyebrow">ОТ СИЛЬНЕЙШЕЙ К СЛАБЕЙШЕЙ</span>
              <h2>Старшинство комбинаций</h2>
            </div>
            <span className="section-count">10 КОМБИНАЦИЙ</span>
          </div>
          <div className="grid gap-3">
            {combinations.map((hand, index) => (
              <Link
                className="module-card"
                href={hand.path}
                key={hand.slug}
              >
                <div className="module-card-top">
                  <span className="module-number">#{index + 1}</span>
                  <span className="module-arrow" aria-hidden="true">
                    ↗
                  </span>
                </div>
                <div>
                  <h3>{hand.name}</h3>
                  <p>{hand.desc}</p>
                  <p className="mt-3 font-mono text-sm text-[var(--ru-color-text)]">
                    {hand.example}
                  </p>
                </div>
                <div className="module-card-footer">
                  <span>СТАРШИНСТВО РУК</span>
                  <span>Подробнее</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
