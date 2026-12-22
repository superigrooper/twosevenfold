import type { Metadata } from "next";
import Link from "next/link";
import PotOddsCalculator from "@/components/pot-odds-calculator";

export const metadata: Metadata = {
  title: "Pot Odds",
};

export default function PotOddsPage() {
  return (
    <main className="shell main-content training-page">
      <Link className="back-link" href="/">
        ← Все модули
      </Link>
      <section className="page-intro">
        <span className="eyebrow">МОДУЛЬ 01 / МАТЕМАТИКА РЕШЕНИЙ</span>
        <h1>Pot Odds</h1>
        <p>
          Сколько эквити нужно, чтобы колл окупался? Сначала определи цену
          решения, затем сравни её со своей оценкой руки.
        </p>
      </section>
      <PotOddsCalculator />
      <section className="lesson-panel">
        <span className="eyebrow">КАК СЧИТАТЬ</span>
        <h2>Цена колла в одном действии</h2>
        <div className="formula-row">
          <span>Необходимая эквити</span>
          <strong>Колл ÷ Банк после колла</strong>
        </div>
        <p>
          В банк до колла уже входит ставка соперника. Прибавь сумму, которую
          нужно доставить. Раздели сумму колла на итоговый банк — получишь
          пороговую эквити для безубыточного решения в упрощённой модели.
        </p>
        <p className="field-note">
          Модель не учитывает рейк, будущие ставки, побочные банки и особенности
          делёжки банка. Это точка старта для анализа, а не универсальная команда
          «колл» или «фолд».
        </p>
      </section>
    </main>
  );
}
