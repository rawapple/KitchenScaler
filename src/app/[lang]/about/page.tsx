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
    title: dict.pages.about.meta.title,
    description: dict.pages.about.meta.description,
    alternates: {
      languages: {
        en: "/en/about",
        fr: "/fr/about",
      },
    },
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const safeLang: Locale = lang === "fr" ? "fr" : "en";
  const dict = getDictionary(safeLang);

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-stone-200 shadow-sm p-6 md:p-10 space-y-5">
      <h1 className="text-3xl font-extrabold text-stone-900">
        {dict.pages.about.h1}
      </h1>
      {dict.pages.about.paragraphs.map((p, idx) => (
        <p key={idx} className="text-stone-700 leading-relaxed">
          {p}
        </p>
      ))}
    </div>
  );
}
