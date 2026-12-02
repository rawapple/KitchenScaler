import type { Metadata } from "next";
import { getDictionary, Locale } from "@/dictionaries/get-dictionary";
import ContactForm from "@/components/ContactForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const dict = getDictionary(lang);
  return {
    title: dict.pages.contact.meta.title,
    description: dict.pages.contact.meta.description,
    alternates: {
      languages: {
        en: "/en/contact",
        fr: "/fr/contact",
      },
    },
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const safeLang: Locale = lang === "fr" ? "fr" : "en";
  const dict = getDictionary(safeLang);

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-stone-200 shadow-sm p-6 md:p-10 space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold text-stone-900">
          {dict.pages.contact.h1}
        </h1>
        <p className="text-stone-600 text-sm md:text-base leading-relaxed">
          {dict.pages.contact.intro}
        </p>
      </div>

      <ContactForm dict={dict} />
    </div>
  );
}