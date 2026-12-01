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
    title: dict.pages.recipeScaler.meta.title,
    description: dict.pages.recipeScaler.meta.description,
    alternates: {
      languages: {
        en: "/en/recipe-scaler",
        fr: "/fr/recipe-scaler",
      },
    },
  };
}

export default async function RecipeScalerPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const safeLang: Locale = lang === "fr" ? "fr" : "en";
  const dict = getDictionary(safeLang);

  return (
    <div className="space-y-8">
      <section className="no-print space-y-2">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-stone-900">
          {dict.pages.recipeScaler.h1}
        </h1>
        <p className="text-stone-600 text-base md:text-lg">
          {dict.pages.recipeScaler.subtitle}
        </p>
      </section>

      <RecipeScaler dict={dict} lang={safeLang} />
    </div>
  );
}
