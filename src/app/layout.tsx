import type { Metadata } from "next";
import SiteHeader from "@/components/site-header";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "TWOSEVENFOLD — Think. Don't guess.",
    template: "%s | TWOSEVENFOLD",
  },
  description:
    "Покерный тренажёр для развития математического мышления и качества решений.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Mobile Chrome can inject Google Cast metadata into <html> before hydration.
  return (
    <html
      lang="ru"
      data-theme="dark"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body>
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
