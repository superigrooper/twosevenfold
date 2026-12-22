import type { Metadata } from "next";
import Link from "next/link";
import SprCalculator from "@/components/spr-calculator";

export const metadata: Metadata = {
  title: "SPR",
};

export default function SprPage() {
  return (
    <main className="shell main-content training-page">
      <Link className="back-link" href="/">
        ← Все модули
      </Link>
      <section className="page-intro">
        <span className="eyebrow">МОДУЛЬ 02 / ПЛАНИРОВАНИЕ РАЗДАЧИ</span>
        <h1>SPR</h1>
        <p>
          Stack-to-Pot Ratio показывает, насколько велик эффективный стек
          относительно банка. Это помогает планировать розыгрыш на флопе.
        </p>
      </section>
      <SprCalculator />
      <section className="lesson-panel">
        <span className="eyebrow">ФОРМУЛА</span>
        <h2>Эффективный стек ÷ Банк</h2>
        <p>
          Сравнивай стек, который реально можно выиграть или проиграть в этой
          раздаче, с размером банка. Чем выше SPR, тем больше денег остаётся
          позади относительно банка и тем важнее планировать игру на нескольких
          улицах.
        </p>
        <p className="field-note">
          Категории низкого, среднего и высокого SPR — учебные ориентиры, а не
          универсальные стратегические рекомендации.
        </p>
      </section>
    </main>
  );
}
