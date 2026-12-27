import type { Metadata } from "next";
import "./reference.css";

export const metadata: Metadata = {
  title: "Справочник игрока",
  description:
    "Покерные понятия, математика, термины кэш-игры и турниров, комбинации и правила дисциплин.",
};

export default function ReferenceLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
