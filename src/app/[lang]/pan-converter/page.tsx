import type { Metadata } from "next";
import { getDictionary, Locale } from "@/dictionaries/get-dictionary";
import PanConverter from "@/components/PanConverter";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const dict = getDictionary(lang);
  return {
    title: dict.pages.panConverter.meta.title,
    description: dict.pages.panConverter.meta.description,
    alternates: {
      languages: {
        en: "/en/pan-converter",
        fr: "/fr/pan-converter",
      },
    },
  };
}

export default async function PanConverterPage({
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
          {dict.pages.panConverter.h1}
        </h1>
        <p className="text-stone-600 text-base md:text-lg">
          {dict.pages.panConverter.subtitle}
        </p>
      </section>

      <PanConverter dict={dict} lang={safeLang} />
    </div>
  );
}
