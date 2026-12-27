import Link from "next/link";
import ThemeToggle from "@/components/theme-toggle";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link
          className="brand"
          href="/"
          aria-label="TWOSEVENFOLD — на главную"
        >
          <span className="brand-mark">27</span>
          <span>TWOSEVENFOLD</span>
        </Link>
        <nav className="header-nav" aria-label="Основные разделы">
          <Link href="/training/pot-odds">Pot Odds</Link>
          <Link href="/training/spr">SPR</Link>
          <Link href="/training/rem">REM</Link>
          <Link className="hidden md:inline" href="/reference">
            Справочник
          </Link>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
