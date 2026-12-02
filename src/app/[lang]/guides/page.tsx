import Link from "next/link";
import type { Metadata } from "next";
import { getDictionary, Locale } from "@/dictionaries/get-dictionary";
import { GUIDES } from "@/data/guides";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const dict = getDictionary(lang);
  return {
    title: dict.pages.guides.meta.title,
    description: dict.pages.guides.meta.description,
    alternates: {
      languages: {
        en: "/en/guides",
        fr: "/fr/guides",
      },
    },
  };
}

export default async function GuidesIndexPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const safeLang: Locale = lang === "fr" ? "fr" : "en";
  const dict = getDictionary(safeLang);

  return (
    <div className="space-y-8">
      <section className="space-y-2">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-stone-900">
          {dict.pages.guides.h1}
        </h1>
        <p className="text-stone-600 text-base md:text-lg">
          {dict.pages.guides.subtitle}
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {GUIDES.map((guide) => {
          const content = guide[safeLang];
          return (
            <Link
              key={guide.slug}
              href={`/${safeLang}/guides/${guide.slug}`}
              className="group p-6 bg-white rounded-2xl border border-stone-200 shadow-sm hover:border-stone-400 hover:shadow transition flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-stone-500">
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 font-semibold">
                    {content.category}
                  </span>
                  <span>•</span>
                  <span>{content.readingTime}</span>
                </div>
                <h2 className="text-lg font-bold text-stone-900 group-hover:text-amber-700 transition">
                  {content.title}
                </h2>
                <p className="text-sm text-stone-600 leading-relaxed">
                  {content.description}
                </p>
              </div>
              <span className="text-sm font-bold text-stone-900">
                {dict.pages.guides.readMore}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
