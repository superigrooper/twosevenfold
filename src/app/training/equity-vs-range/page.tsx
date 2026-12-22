import type { Metadata } from "next";
import Link from "next/link";
import EquityVsRangeCalculator from "@/components/equity-vs-range-calculator";

export const metadata: Metadata = {
  title: "Equity vs Range",
  description:
    "Изучи диапазоны, комбинации и эквити руки против диапазона соперника.",
};

export default function EquityVsRangePage() {
  return (
    <main className="shell main-content training-page learning-page">
      <Link className="back-link" href="/training/pot-odds">
        ← К уроку Pot Odds
      </Link>

      <section className="page-intro">
        <span className="eyebrow">МОДУЛЬ 01 / СЛЕДУЮЩИЙ ШАГ</span>
        <h1>Equity vs Range</h1>
        <p>
          Перестань угадывать одну конкретную руку соперника. Учись оценивать
          все правдоподобные комбинации, которые он может иметь, и считать долю
          банка против всего диапазона.
        </p>
      </section>

      <nav className="lesson-nav" aria-label="Содержание урока">
        <a href="#range">Что такое диапазон</a>
        <a href="#combos">Комбинации и блокеры</a>
        <a href="#equity">Что такое equity</a>
        <a href="#calculator">Калькулятор</a>
        <a href="#pot-odds">Сравнение с Pot Odds</a>
      </nav>

      <section className="lesson-panel lesson-section" id="range">
        <span className="eyebrow">01 / ДИАПАЗОН ВМЕСТО УГАДЫВАНИЯ</span>
        <h2>Что такое range</h2>
        <p>
          Диапазон (range) — набор рук, с которыми соперник мог прийти к
          текущему решению. Мы не знаем его карты, поэтому строим гипотезу на
          основе позиции, предыдущих действий, размеров ставок и стиля игры.
        </p>
        <p>
          Диапазон не должен быть случайным списком всех возможных рук.
          Например, игрок, который открылся с ранней позиции и продолжил против
          крупного рейза, обычно представляет не тот же набор рук, что игрок,
          который защищал большой блайнд против маленького открытия.
        </p>
        <div className="learning-note">
          <strong>Диапазон — это модель, а не знание карт соперника.</strong>
          <p>
            Equity зависит от того, какие руки ты включил в модель и как часто
            соперник приходит с каждой из них. Ошибка в диапазоне даст ошибочную
            оценку даже при безупречном математическом расчёте.
          </p>
        </div>
        <h3>Три типа сравнения</h3>
        <div className="lesson-grid">
          <div className="lesson-mini-card">
            <span className="eyebrow">HAND VS HAND</span>
            <strong>Рука против руки</strong>
            <p>Например, A♠ K♥ против Q♠ Q♦.</p>
          </div>
          <div className="lesson-mini-card">
            <span className="eyebrow">HAND VS RANGE</span>
            <strong>Рука против диапазона</strong>
            <p>Твои A♠ K♥ против набора рук, с которыми соперник продолжает.</p>
          </div>
        </div>
        <p>
          В реальной раздаче чаще полезен второй вариант: нам редко известны
          точные карты, зато мы можем оценить набор возможных комбинаций.
        </p>
      </section>

      <section className="lesson-panel lesson-section" id="combos">
        <span className="eyebrow">02 / COMBO COUNTING</span>
        <h2>Сколько комбинаций у каждой руки</h2>
        <p>
          Запись руки описывает не одну конкретную пару карт, а несколько
          возможных комбинаций. До учёта твоих карт и борда у карманной пары
          шесть комбинаций, у одномастной руки — четыре, у разномастной —
          двенадцать.
        </p>
        <div className="learning-table-wrap">
          <table className="learning-table">
            <thead>
              <tr>
                <th scope="col">Обозначение</th>
                <th scope="col">Комбинаций</th>
                <th scope="col">Что означает</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>AA</td>
                <td>6</td>
                <td>Шесть способов получить двух тузов.</td>
              </tr>
              <tr>
                <td>AKs</td>
                <td>4</td>
                <td>Туз и король одной масти.</td>
              </tr>
              <tr>
                <td>AKo</td>
                <td>12</td>
                <td>Туз и король разных мастей.</td>
              </tr>
              <tr>
                <td>AK</td>
                <td>16</td>
                <td>Все четыре suited и двенадцать offsuit комбинаций.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <h3>Почему число комбинаций меняется</h3>
        <p>
          Твои карты и борд физически убирают карты из колоды. Если у тебя на
          руках один туз, соперник уже не может получить все шесть комбинаций
          AA: остаётся только три. Это card removal — тот же принцип, который ты
          изучил в уроке о блокерах, теперь применённый ко всему диапазону.
        </p>
        <div className="formula-row">
          <span>Комбинации карманной пары</span>
          <strong>n × (n − 1) ÷ 2</strong>
        </div>
        <div className="formula-row">
          <span>Комбинации двух разных рангов</span>
          <strong>Карты первого ранга × карты второго ранга</strong>
        </div>
      </section>

      <section className="lesson-panel lesson-section" id="equity">
        <span className="eyebrow">03 / ДОЛЯ БАНКА</span>
        <h2>Что такое equity</h2>
        <p>
          Equity — ожидаемая доля банка, которая принадлежит твоей руке на
          вскрытии против конкретной руки или диапазона. Победа приносит целый
          банк, делёжка — его часть. Поэтому equity включает не только
          вероятность победить, но и половину вероятности поделить банк между
          двумя игроками.
        </p>
        <div className="formula-row">
          <span>Equity против одной руки или диапазона</span>
          <strong>(Победы + ½ × Делёжки) ÷ Все исходы</strong>
        </div>
        <p>
          Против диапазона каждый возможный набор карт соперника даёт свой
          результат. Затем эти результаты усредняются с учётом количества
          доступных комбинаций. Если одна рука представлена двенадцатью
          комбинациями, а другая — только тремя, первая влияет на итог сильнее.
        </p>
        <div className="learning-note">
          <strong>Частота комбинации меняет её вклад в диапазон.</strong>
          <p>
            Не каждую руку соперник разыгрывает одинаково часто. Запись
            AKs@50% означает, что каждая конкретная комбинация AKs учитывается
            с половинным весом. Если частота не указана, калькулятор использует
            100%. Одна и та же комбинация не может одновременно входить в
            диапазон с разными частотами.
          </p>
        </div>
        <div className="learning-note">
          <strong>Equity — не вероятность улучшиться.</strong>
          <p>
            Ты можешь уже быть впереди и не нуждаться в усилении. Или
            улучшиться, но всё равно проиграть. Расчёт equity оценивает итог на
            вскрытии по всем возможным продолжениям борда, а не только
            количество аутов.
          </p>
        </div>
        <h3>Как считается equity диапазона</h3>
        <ol className="lesson-list">
          <li>Запиши правдоподобный диапазон соперника.</li>
          <li>Разверни обозначения рук в конкретные комбинации карт.</li>
          <li>Удали комбинации, которые пересекаются с Hero и бордом.</li>
          <li>
            Для каждой оставшейся комбинации перебери возможные карты борда.
          </li>
          <li>
            Посчитай победы, поражения и делёжки, затем получи итоговую долю
            банка.
          </li>
        </ol>
      </section>

      <section className="lesson-panel lesson-section" id="calculator">
        <span className="eyebrow">04 / ИНТЕРАКТИВНЫЙ РАСЧЁТ</span>
        <h2>Проверь диапазон на практике</h2>
        <p>
          В примере уже заданы твои карты, флоп и диапазон продолжения
          соперника. Измени его диапазон или борд и посмотри, как блокеры и
          состав возможных рук и их частоты влияют на equity.
        </p>
        <EquityVsRangeCalculator />
      </section>

      <section className="lesson-panel lesson-section" id="pot-odds">
        <span className="eyebrow">05 / СВЯЗЬ С POT ODDS</span>
        <h2>Сравни equity с ценой колла</h2>
        <p>
          Теперь можно соединить два понятия. Pot Odds показывают минимальную
          долю итогового банка, которая нужна для безубыточного колла. Equity
          против диапазона показывает, какую долю банка твоя рука в среднем
          получает на вскрытии против заданного набора рук.
        </p>
        <div className="learning-table-wrap">
          <table className="learning-table">
            <thead>
              <tr>
                <th scope="col">Equity</th>
                <th scope="col">Порог Pot Odds</th>
                <th scope="col">Разница</th>
                <th scope="col">Оценка</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>34%</td>
                <td>25%</td>
                <td>+9 п.п.</td>
                <td>Выше порога</td>
              </tr>
              <tr>
                <td>22%</td>
                <td>30%</td>
                <td>−8 п.п.</td>
                <td>Ниже порога</td>
              </tr>
              <tr>
                <td>30%</td>
                <td>30%</td>
                <td>0 п.п.</td>
                <td>Точка безубыточности до рейка</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="field-note">
          Сравнение equity с порогом напрямую описывает решение, когда колл
          закрывает торговлю (например, all-in), либо когда дальнейших вложений
          не будет. На флопе при оставшихся стеках нужно дополнительно учитывать
          будущие ставки, реализацию equity, рейк и возможные дополнительные
          решения. Высокое equity само по себе не означает автоматический колл.
        </p>
      </section>

      <section className="lesson-references" aria-label="Источники">
        <span className="eyebrow">ИСТОЧНИКИ И ДОПОЛНИТЕЛЬНОЕ ЧТЕНИЕ</span>
        <a
          href="https://www.pokerstrategy.com/strategy/various-poker/ranges-equity-introduction/"
          target="_blank"
          rel="noreferrer"
        >
          PokerStrategy — Ranges & Equity
        </a>
        <a
          href="https://www.thinkingpoker.net/articles/range-thinking/"
          target="_blank"
          rel="noreferrer"
        >
          Thinking Poker — Thinking About Ranges
        </a>
        <a
          href="https://www.888poker.com/magazine/strategy/poker-hand-strength"
          target="_blank"
          rel="noreferrer"
        >
          888poker — Hand Strength and Range Equity
        </a>
      </section>
    </main>
  );
}
