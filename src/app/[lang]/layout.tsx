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
      <footer className="no-print border-t border-stone-200 py-6 text-center text-sm text-stone-400">
        {dict.footer}
      </footer>
    </div>
  );
}
