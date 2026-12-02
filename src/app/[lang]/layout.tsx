import Link from "next/link";
import Navbar from "@/components/Navbar";
import { getDictionary, Locale } from "@/dictionaries/get-dictionary";

export async function generateStaticParams() {
  return [{ lang: "en" }, { lang: "fr" }];
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const safeLang: Locale = lang === "fr" ? "fr" : "en";
  const dict = getDictionary(safeLang);

  return (
    <div className="min-h-screen flex flex-col bg-stone-50 text-stone-900">
      <Navbar lang={safeLang} dict={dict} />
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-8 py-8 md:py-12">
        {children}
      </main>
      <footer className="no-print border-t border-stone-200 py-8 px-4 sm:px-8 text-sm text-stone-500">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>{dict.footer}</p>
          <div className="flex items-center gap-5">
            <Link
              href={`/${safeLang}/about`}
              className="hover:text-stone-900 transition"
            >
              {dict.footerLinks.about}
            </Link>
            <Link
              href={`/${safeLang}/contact`}
              className="hover:text-stone-900 transition"
            >
              {dict.footerLinks.contact}
            </Link>
            <Link
              href={`/${safeLang}/privacy`}
              className="hover:text-stone-900 transition"
            >
              {dict.footerLinks.privacy}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
