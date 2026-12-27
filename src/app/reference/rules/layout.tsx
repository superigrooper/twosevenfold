import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Правила покера",
  description:
    "Правила Texas Hold'em, Pot-Limit Omaha, Seven Card Stud и смешанной игры H.O.R.S.E.",
};

export default function PokerRulesLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
