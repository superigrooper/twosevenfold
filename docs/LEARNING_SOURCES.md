# Материалы для проверки учебных формул

Эти ссылки использованы как отправная точка для формул и терминологии. Текст источников не копируется в интерфейс; объяснения TWOSEVENFOLD должны быть авторскими и учитывать ограничения модели.

## Pot Odds

- PokerStars Learn — https://www.pokerstars.com/poker/learn/lesson/pot-odds/
- GTO Wizard — https://blog.gtowizard.com/what-are-pot-odds-in-poker/

Базовая формула:

Required Equity = Call Amount / Pot After Call

Она предполагает, что текущий банк уже включает ставку соперника. Упрощённая версия не моделирует будущие ставки, рейк, side pots и особенности делёжки банка.

## Outs и вероятности

- PokerStars Learn — https://www.pokerstars.com/poker/learn/lesson/calculating-outs/
- PokerStars Learn — https://www.pokerstars.com/poker/learn/strategies/poker-tips-outs-odds/
- PokerStrategy — https://www.pokerstrategy.com/strategy/fixed-limit/post-flop-mathematics-odds-outs/

После флопа остаётся 47 неизвестных карт, после тёрна — 46.

Для n чистых аутов:

- На тёрне: P = n / 46.
- На флопе до ривера: P = 1 - ((47 - n) / 47) × ((46 - n) / 46).

Rule of 4 and 2 — приблизительная оценка вероятности попасть в один из аутов: умножить число аутов на 4 на флопе (две карты впереди) или на 2 на тёрне (одна карта впереди). Это не полная equity против диапазона соперника.

## Discounted Outs

- PokerStrategy Glossary — https://www.pokerstrategy.com/glossary/Discounted-Outs/
- PokerStrategy — https://www.pokerstrategy.com/strategy/fixed-limit/post-flop-mathematics-odds-outs/

Не все карты, формально улучшающие комбинацию, приводят к выигрышной руке. Учитываются карты, которые усиливают соперника, завершают более сильное дро или оставляют нас позади. Дисконтирование зависит от диапазона соперника и ситуации; не существует универсальной фиксированной скидки.

## Implied Odds

- PokerStars Learn — https://www.pokerstars.com/poker/learn/strategies/calculating-implied-odds-and-when-it-matters/
- PokerStars Learn — https://www.pokerstars.com/poker/learn/lesson/pot-odds/

Implied Odds учитывают ожидаемые будущие выигрыши после улучшения. Reverse Implied Odds — риск дополнительных потерь на будущих улицах даже после улучшения.

## Blockers и card removal

- GTO Wizard — https://blog.gtowizard.com/understanding-blockers-in-poker/
- GTO Wizard Glossary — https://lp.gtowizard.com/glossary/blocker/
- GTO Wizard — https://blog.gtowizard.com/a-beginners-guide-to-poker-combinatorics/

Блокеры сокращают число доступных сопернику комбинаций. Их значение зависит от диапазона, линии розыгрыша и того, какие именно комбинации мы хотим заблокировать или оставить возможными.

## SPR

- PokerStars Learn — https://www.pokerstars.com/poker/learn/lesson/introduction-to-stack-to-pot-ratio-spr/

Формула:

SPR = Effective Stack / Pot Size

Диапазоны низкого, среднего и высокого SPR показываются как учебные ориентиры, не как самостоятельная рекомендация.

## REM

- The Poker Bank — https://www.thepokerbank.com/strategy/concepts/rem/

REM = Range → Equity → Maximize.

REM в тренажёре подаётся как последовательность анализа: определить диапазон, оценить equity против него, затем выбрать линию для максимизации результата.
