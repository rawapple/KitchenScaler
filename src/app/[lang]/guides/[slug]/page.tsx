import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getDictionary, Locale } from "@/dictionaries/get-dictionary";
import { GUIDES, getGuideBySlug } from "@/data/guides";

export async function generateStaticParams() {
  const locales: Locale[] = ["en", "fr"];
  return locales.flatMap((lang) =>
    GUIDES.map((g) => ({ lang, slug: g.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  const safeLang: Locale = lang === "fr" ? "fr" : "en";
  const guide = getGuideBySlug(slug);
  if (!guide) return {};
  const content = guide[safeLang];

  return {
    title: `${content.title} | KitchenScaler`,
    description: content.description,
    alternates: {
      languages: {
        en: `/en/guides/${slug}`,
        fr: `/fr/guides/${slug}`,
      },
    },
  };
}

export default async function GuideArticlePage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  const safeLang: Locale = lang === "fr" ? "fr" : "en";
  const dict = getDictionary(safeLang);
  const guide = getGuideBySlug(slug);

  if (!guide) {
    notFound();
  }

  const content = guide[safeLang];

  return (
    <article className="max-w-3xl mx-auto space-y-8">
      <div>
        <Link
          href={`/${safeLang}/guides`}
          className="text-sm font-medium text-stone-500 hover:text-stone-900 transition"
        >
          {dict.pages.guides.backToGuides}
        </Link>
      </div>

      <header className="space-y-3 border-b border-stone-200 pb-6">
        <div className="flex items-center gap-2 text-xs text-stone-500">
          <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 font-semibold">
            {content.category}
          </span>
          <span>•</span>
          <span>{content.readingTime}</span>
          <span>•</span>
          <span>{guide.publishedAt}</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-stone-900">
          {content.title}
        </h1>
        <p className="text-stone-600 text-base md:text-lg leading-relaxed">
          {content.description}
        </p>
      </header>

      <div className="space-y-8">
        {content.sections.map((section, idx) => (
          <section key={idx} className="space-y-3">
            <h2 className="text-xl font-bold text-stone-900">
              {section.heading}
            </h2>
            {section.paragraphs.map((p, pIdx) => (
              <p key={pIdx} className="text-stone-700 leading-relaxed">
                {p}
              </p>
            ))}
            {section.bullets && (
              <ul className="list-disc pl-5 space-y-1.5 text-stone-700">
                {section.bullets.map((b, bIdx) => (
                  <li key={bIdx}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      {/* Internal Link CTA back to Calculator */}
      <div className="p-6 rounded-2xl bg-stone-900 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="text-sm text-stone-300">
          {dict.home.subtitle}
        </div>
        <Link
          href={`/${safeLang}${guide.ctaPath}`}
          className="shrink-0 px-5 py-3 bg-amber-400 hover:bg-amber-300 text-stone-900 font-bold rounded-xl text-sm transition"
        >
          {content.ctaText}
        </Link>
      </div>
    </article>
  );
}
