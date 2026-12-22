import type { Metadata } from "next";
import Link from "next/link";
import RemWorkflow from "@/components/rem-workflow";

export const metadata: Metadata = {
  title: "REM",
};

export default function RemPage() {
  return (
    <main className="shell main-content training-page">
      <Link className="back-link" href="/">
        ← Все модули
      </Link>
      <section className="page-intro">
        <span className="eyebrow">МОДУЛЬ 03 / ПОСЛЕДОВАТЕЛЬНОСТЬ РЕШЕНИЯ</span>
        <h1>REM</h1>
        <p>
          Не пытайся угадать две конкретные карты соперника. Построй диапазон,
          оцени эквити и выбери линию, которая максимизирует результат.
        </p>
      </section>
      <RemWorkflow />
      <section className="lesson-panel">
        <span className="eyebrow">RANGE → EQUITY → MAXIMIZE</span>
        <h2>Три шага вместо одной догадки</h2>
        <p>
          Сначала определи правдоподобный диапазон соперника по его действиям.
          Затем оцени, как твоя рука стоит против всего диапазона, а не против
          одной выбранной комбинации. После этого выбирай действие и размер,
          которые лучше всего реализуют твоё преимущество.
        </p>
      </section>
    </main>
  );
}
