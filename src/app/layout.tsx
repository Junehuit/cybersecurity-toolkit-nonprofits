import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Cybersecurity Toolkit for Nonprofits",
    template: "%s · Nonprofit Security Toolkit",
  },
  description:
    "Practical checklists, playbooks, and templates sized for nonprofits and small teams without dedicated security staff.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable}`}>
      <body className="min-h-screen bg-surface text-ink antialiased">
        <a
          href="#main"
          className="absolute left-[-10000px] top-auto z-50 rounded-md bg-accent px-3 py-2 text-sm font-semibold text-white focus:left-4 focus:top-4 focus:outline-none"
        >
          Skip to content
        </a>
        <SiteNav />
        <main id="main" className="mx-auto w-full max-w-6xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
