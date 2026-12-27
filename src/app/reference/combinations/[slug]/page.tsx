import Link from "next/link";
import { notFound } from "next/navigation";
import { combinations } from "@/data/hand-combinations";

const comparisonRules: Record<string, string> = {
  "royal-flush":
    "Все пять карт от десятки до туза одной масти. Это старший возможный стрит-флеш; более высокой комбинации в стандартной старшей игре нет.",
  "straight-flush":
    "Пять последовательных карт одной масти. Сравнивается по старшей карте последовательности. Туз может быть старшей картой в A-K-Q-J-10 или младшей в A-2-3-4-5.",
  "four-of-a-kind":
    "Сначала сравнивается достоинство четырёх одинаковых карт. Если каре совпадает, решает пятая карта — кикер.",
  "full-house":
    "Сначала сравнивается достоинство тройки, затем достоинство пары. Масть карт значения не имеет.",
  flush:
    "Сравнивайте карты по убыванию достоинства: сначала старшую, затем следующую и так далее. При полном равенстве пяти карт банки делятся.",
  straight:
    "Сравнивается старшая карта последовательности. Туз может завершать старшую последовательность A-K-Q-J-10 или младшую A-2-3-4-5, но не связывает K-A-2-3-4.",
  "three-of-a-kind":
    "Сначала сравнивается достоинство тройки, затем первый и второй кикеры. Сет и трипс имеют одинаковое старшинство.",
  "two-pair":
    "Сначала сравнивается старшая пара, затем младшая пара, затем пятая карта — кикер.",
  "one-pair":
    "Сравнивается достоинство пары. При равной паре последовательно сравниваются три кикера от старшего к младшему.",
  "high-card":
    "Если ни у кого нет готовой комбинации, сравниваются пять старших карт по порядку. Масть не задаёт старшинство.",
};

export function generateStaticParams() {
  return combinations.map((hand) => ({ slug: hand.slug }));
}

export default async function CombinationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const hand = combinations.find((item) => item.slug === slug);

  if (!hand) {
    notFound();
  }

  const rank = combinations.findIndex((item) => item.slug === slug) + 1;

  return (
    <main className="shell main-content learning-page">
      <Link className="back-link" href="/reference">
        ← К справочнику игрока
      </Link>
      <section className="page-intro">
        <span className="eyebrow">КОМБИНАЦИЯ #{rank} ИЗ 10</span>
        <h1>{hand.name}</h1>
        <p>{hand.desc}</p>
      </section>
      <section className="lesson-panel">
        <span className="eyebrow">ПРИМЕР</span>
        <h2 className="mt-2 font-mono text-2xl">{hand.example}</h2>
        <h3 className="mt-6 text-lg font-bold">
          Как сравнивать одинаковые комбинации
        </h3>
        <p>{comparisonRules[slug]}</p>
      </section>
      <section className="lesson-panel">
        <h2>Порядок силы</h2>
        <p>
          В стандартном покере старшая комбинация из пяти карт выигрывает у
          младшей. Если тип комбинации одинаков, сравниваются её ключевые карты
          и затем кикеры. Масти не используются для разрешения равенства в
          обычной игре на старшую комбинацию.
        </p>
        <Link className="button button-secondary mt-4" href="/reference">
          Вернуться к справочнику
        </Link>
      </section>
    </main>
  );
}
