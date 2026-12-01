"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Dictionary, Locale } from "@/dictionaries/get-dictionary";

export default function Navbar({
  lang,
  dict,
}: {
  lang: Locale;
  dict: Dictionary;
}) {
  const pathname = usePathname() || `/${lang}`;
  const nextLang: Locale = lang === "en" ? "fr" : "en";

  // Keep user on the same sub-page when switching language
  const switchedPath = pathname.replace(/^\/(en|fr)/, `/${nextLang}`);

  const navLinks = [
    { href: `/${lang}`, label: dict.nav.home, exact: true },
    { href: `/${lang}/recipe-scaler`, label: dict.nav.recipeScaler },
    { href: `/${lang}/pan-converter`, label: dict.nav.panConverter },
    {
      href: `/${lang}/measurement-converter`,
      label: dict.nav.measurementConverter,
    },
  ];

  return (
    <header className="no-print sticky top-0 z-30 bg-stone-50/90 backdrop-blur border-b border-stone-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <Link href={`/${lang}`} className="flex items-center gap-2">
          <span className="text-2xl">⚖️</span>
          <span className="font-bold text-lg tracking-tight text-stone-900">
            {dict.brand}
          </span>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2 order-3 sm:order-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          {navLinks.map((item) => {
            const isActive = item.exact
              ? pathname === item.href
              : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition ${
                  isActive
                    ? "bg-stone-900 text-white"
                    : "text-stone-600 hover:bg-stone-200/70 hover:text-stone-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href={switchedPath}
          className="order-2 sm:order-3 px-3.5 py-1.5 text-xs sm:text-sm font-medium bg-white border border-stone-300 rounded-full hover:bg-stone-100 transition shadow-sm"
        >
          🌐 {dict.switchLang}
        </Link>
      </div>
    </header>
  );
}
