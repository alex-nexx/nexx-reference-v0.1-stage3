import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { ScreenNav } from "@/components/chrome/ScreenNav";
import { SessionProvider } from "@/components/chrome/SessionContext";

export const metadata: Metadata = {
  title: "NEXX.business — Reference Build",
  description: "Эталонная UI-копия NEXX.business (Next.js + Tailwind).",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <ScreenNav />
        <SessionProvider>{children}</SessionProvider>
      </body>
    </html>
  );
}
