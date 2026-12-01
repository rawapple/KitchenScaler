import Link from "next/link";
import type { Metadata } from "next";
import { getDictionary, Locale } from "@/dictionaries/get-dictionary";
import RecipeScaler from "@/components/RecipeScaler";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const dict = getDictionary(lang);
  return {
    title: dict.home.meta.title,
    description: dict.home.meta.description,
    alternates: {
      languages: {
        en: "/en",
        fr: "/fr",
      },
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const safeLang: Locale = lang === "fr" ? "fr" : "en";
  const dict = getDictionary(safeLang);

  const cards = [
    {
      href: `/${safeLang}/recipe-scaler`,
      icon: "🥣",
      ...dict.home.cards.recipe,
    },
    {
      href: `/${safeLang}/pan-converter`,
      icon: "🎂",
      ...dict.home.cards.pan,
    },
    {
      href: `/${safeLang}/measurement-converter`,
      icon: "🌡️",
      ...dict.home.cards.measurement,
    },
  ];

  return (
    <div className="space-y-10">
      {/* Hero */}
      <section className="no-print space-y-3">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-stone-900">
          {dict.home.h1}
        </h1>
        <p className="text-stone-600 text-base md:text-lg max-w-3xl">
          {dict.home.subtitle}
        </p>
      </section>

      {/* 3 Tool Hub Cards */}
      <section className="no-print grid grid-cols-1 md:grid-cols-3 gap-4">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="group p-5 bg-white rounded-2xl border border-stone-200 shadow-sm hover:border-stone-400 hover:shadow transition flex flex-col justify-between gap-4"
          >
            <div>
              <div className="text-2xl mb-2">{card.icon}</div>
              <h2 className="font-bold text-stone-900 mb-1 group-hover:text-amber-700 transition">
                {card.title}
              </h2>
              <p className="text-xs text-stone-600 leading-relaxed">
                {card.desc}
              </p>
            </div>
            <span className="text-xs font-bold text-stone-900">
              {card.cta}
            </span>
          </Link>
        ))}
      </section>

      {/* Direct Access to Recipe Scaler on Home */}
      <section>
        <RecipeScaler dict={dict} lang={safeLang} />
      </section>
    </div>
  );
}
