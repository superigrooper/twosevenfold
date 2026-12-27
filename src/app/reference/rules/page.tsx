import Link from "next/link";

const ruleBooks = [
  {
    number: "01",
    title: "Техасский Холдем",
    subtitle: "No-Limit Hold'em",
    description:
      "Две закрытые карты, пять общих карт и четыре улицы торгов. Базовые правила безлимитного формата.",
    href: "/reference/rules/holdem",
  },
  {
    number: "02",
    title: "Омаха",
    subtitle: "Pot-Limit Omaha",
    description:
      "Четыре закрытые карты. Для итоговой комбинации обязательно используются ровно две карты руки и три карты борда.",
    href: "/reference/rules/omaha",
  },
  {
    number: "03",
    title: "Семикарточный Стад",
    subtitle: "Seven Card Stud",
    description:
      "Личные открытые и закрытые карты, улицы торговли и фиксированная структура ставок.",
    href: "/reference/rules/stud",
  },
  {
    number: "04",
    title: "H.O.R.S.E.",
    subtitle: "Mixed Game",
    description:
      "Ротация пяти дисциплин: Hold'em, Omaha Hi-Lo, Razz, Seven Card Stud и Stud Hi-Lo.",
    href: "/reference/rules/horse",
  },
];

export default function PokerRulesIndexPage() {
  return (
    <main className="shell main-content learning-page">
      <Link className="back-link" href="/reference">
        ← К справочнику игрока
      </Link>
      <section className="page-intro">
        <span className="eyebrow">ПОКЕРНАЯ БАЗА ЗНАНИЙ</span>
        <h1>Правила покера</h1>
        <p>
          Справочные материалы по основным разновидностям покера. Правила
          конкретного казино, турнира или стола могут уточнять структуру ставок,
          обязательные взносы, лимиты повышений и порядок разрешения спорных
          ситуаций.
        </p>
      </section>
      <div className="grid gap-4 md:grid-cols-2">
        {ruleBooks.map((book) => (
          <Link
            className="module-card"
            href={book.href}
            key={book.number}
          >
            <div className="module-card-top">
              <span className="module-number">{book.number}</span>
              <span className="module-arrow" aria-hidden="true">
                ↗
              </span>
            </div>
            <div>
              <span className="eyebrow">{book.subtitle}</span>
              <h3>{book.title}</h3>
              <p>{book.description}</p>
            </div>
            <div className="module-card-footer">
              <span>СПРАВОЧНЫЙ РАЗДЕЛ</span>
              <span>Открыть правила</span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
