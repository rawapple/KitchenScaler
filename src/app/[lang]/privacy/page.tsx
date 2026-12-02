import type { Metadata } from "next";
import { getDictionary, Locale } from "@/dictionaries/get-dictionary";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const dict = getDictionary(lang);
  return {
    title: dict.pages.privacy.meta.title,
    description: dict.pages.privacy.meta.description,
    alternates: {
      languages: {
        en: "/en/privacy",
        fr: "/fr/privacy",
      },
    },
  };
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const safeLang: Locale = lang === "fr" ? "fr" : "en";
  const dict = getDictionary(safeLang);

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-stone-200 shadow-sm p-6 md:p-10 space-y-6">
      <div className="border-b border-stone-200 pb-4">
        <h1 className="text-3xl font-extrabold text-stone-900">
          {dict.pages.privacy.h1}
        </h1>
        <p className="text-xs text-stone-500 mt-1">
          {dict.pages.privacy.updated}
        </p>
      </div>

      {dict.pages.privacy.sections.map((section, idx) => (
        <section key={idx} className="space-y-2">
          <h2 className="text-lg font-bold text-stone-900">
            {section.heading}
          </h2>
          <p className="text-stone-700 leading-relaxed text-sm md:text-base">
            {section.text}
          </p>
        </section>
      ))}
    </div>
  );
}
