import Link from "next/link";

const modules = [
  {
    number: "01",
    title: "Pot Odds",
    subtitle: "Цена решения",
    description:
      "Рассчитывай необходимую эквити и сравнивай её со своей оценкой шансов на победу.",
    href: "/training/pot-odds",
    status: "ИНТЕРАКТИВНЫЙ КАЛЬКУЛЯТОР",
  },
  {
    number: "02",
    title: "SPR",
    subtitle: "Глубина банка",
    description:
      "Оценивай эффективный стек относительно банка и планируй игру на последующих улицах.",
    href: "/training/spr",
    status: "ИНТЕРАКТИВНЫЙ КАЛЬКУЛЯТОР",
  },
  {
    number: "03",
    title: "REM",
    subtitle: "Структура мышления",
    description:
      "Разбирай решение последовательно: диапазон соперника, эквити и максимизация результата.",
    href: "/training/rem",
    status: "ПОШАГОВЫЙ РАЗБОР",
  },
];

export default function HomePage() {
  return (
    <main className="shell main-content">
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">POKER DECISION TRAINER</span>
          <h1>
            Думай в цифрах.
            <br />
            <span>Не гадай.</span>
          </h1>
          <p>
            Тренажёр покерных решений: считай цену колла, оценивай глубину
            стеков и выстраивай последовательную стратегию.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/training/pot-odds">
              Начать тренировку
            </Link>
            <span className="hero-note">Без аккаунта. Без лишнего шума.</span>
          </div>
        </div>
        <section className="hero-side" aria-label="Принцип тренажёра">
          <div className="hero-side-top">
            <span className="eyebrow">THE PRINCIPLE</span>
            <span className="hero-number">27</span>
          </div>
          <div className="hero-equation">
            <span>THINK</span>
            <span className="equation-line" />
            <span>DON&apos;T GUESS</span>
          </div>
          <p>Сильное решение начинается с правильного вопроса.</p>
        </section>
      </section>

      <section className="modules-section" aria-labelledby="modules-heading">
        <div className="section-heading">
          <div>
            <span className="eyebrow">ОСНОВА ИГРЫ</span>
            <h2 id="modules-heading">Тренировочные модули</h2>
          </div>
          <span className="section-count">03 МОДУЛЯ</span>
        </div>
        <div className="module-grid">
          {modules.map((module) => (
            <Link
              className="module-card"
              href={module.href}
              key={module.number}
            >
              <div className="module-card-top">
                <span className="module-number">{module.number}</span>
                <span className="module-arrow" aria-hidden="true">
                  ↗
                </span>
              </div>
              <div>
                <span className="eyebrow">{module.subtitle}</span>
                <h3>{module.title}</h3>
                <p>{module.description}</p>
              </div>
              <div className="module-card-footer">
                <span>{module.status}</span>
                <span>Открыть модуль</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="modules-section" aria-labelledby="knowledge-heading">
        <div className="section-heading">
          <div>
            <span className="eyebrow">СПРАВОЧНЫЕ МАТЕРИАЛЫ</span>
            <h2 id="knowledge-heading">База знаний</h2>
          </div>
          <span className="section-count">ДЛЯ ИЗУЧЕНИЯ И ПОВТОРЕНИЯ</span>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <Link className="module-card" href="/reference">
            <div className="module-card-top">
              <span className="eyebrow">ТЕРМИНЫ И МАТЕМАТИКА</span>
              <span className="module-arrow" aria-hidden="true">
                ↗
              </span>
            </div>
            <div>
              <h3>Справочник игрока</h3>
              <p>
                Понятия, позиции, действия, математика, кэш-игра, турниры и
                комбинации.
              </p>
            </div>
            <div className="module-card-footer">
              <span>СЛОВАРЬ И КОМБИНАЦИИ</span>
              <span>Открыть</span>
            </div>
          </Link>
          <Link className="module-card" href="/reference/rules">
            <div className="module-card-top">
              <span className="eyebrow">ПОПУЛЯРНЫЕ ДИСЦИПЛИНЫ</span>
              <span className="module-arrow" aria-hidden="true">
                ↗
              </span>
            </div>
            <div>
              <h3>Правила покера</h3>
              <p>Техасский Холдем, Омаха, Стад и смешанная игра H.O.R.S.E.</p>
            </div>
            <div className="module-card-footer">
              <span>ЧЕТЫРЕ СПРАВОЧНЫХ РАЗДЕЛА</span>
              <span>Открыть</span>
            </div>
          </Link>
        </div>
      </section>

      <section className="principle-strip">
        <span className="eyebrow">НЕ УГАДЫВАЙ СЛЕДУЮЩУЮ КАРТУ</span>
        <p>
          Учись принимать решения, которые остаются правильными на дистанции.
        </p>
      </section>
    </main>
  );
}
