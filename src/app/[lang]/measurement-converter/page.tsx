import type { Metadata } from "next";
import { getDictionary, Locale } from "@/dictionaries/get-dictionary";
import MeasurementConverter from "@/components/MeasurementConverter";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const dict = getDictionary(lang);
  return {
    title: dict.pages.measurementConverter.meta.title,
    description: dict.pages.measurementConverter.meta.description,
    alternates: {
      languages: {
        en: "/en/measurement-converter",
        fr: "/fr/measurement-converter",
      },
    },
  };
}

export default async function MeasurementConverterPage({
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
          {dict.pages.measurementConverter.h1}
        </h1>
        <p className="text-stone-600 text-base md:text-lg">
          {dict.pages.measurementConverter.subtitle}
        </p>
      </section>

      <MeasurementConverter dict={dict} />
    </div>
  );
}
