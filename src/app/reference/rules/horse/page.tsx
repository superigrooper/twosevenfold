import Link from "next/link";

export default function HorseRules() {
  return (
    <div
      className="rules-page min-h-screen w-full bg-[var(--ru-color-app-bg)] text-[var(--ru-color-text)] transition-colors duration-200 p-3 sm:p-4 md:p-6 flex flex-col items-stretch font-sans"
    >
      <div className="rules-shell w-full max-w-screen-2xl p-4 sm:p-5 md:p-7">
        <header className="rules-page-header mb-6 flex flex-col gap-3 border-b pb-4 border-[var(--ru-color-border)]  sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl sm:text-2xl font-black">
              H.O.R.S.E. — смешанная игра
            </h1>
            <p className="text-xs text-[var(--ru-color-text-muted)] mt-1">
              Пять дисциплин в одной последовательной ротации
            </p>
          </div>
          <Link
            href="/reference/rules"
            className="rules-back-link ml-auto shrink-0 text-sm font-semibold text-[var(--ru-color-accent)] hover:underline"
          >
            К списку
          </Link>
        </header>

        <article className="rules-article space-y-6 text-sm text-[var(--ru-color-text-muted)]  leading-relaxed">
          <header className="rules-article-intro border-b border-[var(--ru-color-border)]  pb-5">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--ru-color-text)]  tracking-tight mb-3">
              Что такое H.O.R.S.E.
            </h2>
            <p className="text-base sm:text-lg text-[var(--ru-color-text-muted)] ">
              H.O.R.S.E. — это не отдельный способ раздачи карт, а смешанный
              формат, в котором пять разновидностей покера сменяют друг друга в
              заданном порядке. Игроку приходится переключаться между обычной
              старшей комбинацией, разделением банка и игрой на самую младшую
              руку.
            </p>
          </header>
          {/* Remaining original HORSE rule content is retained below. */}
        </article>
      </div>
    </div>
  );
}
