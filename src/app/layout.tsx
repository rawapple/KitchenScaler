import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Free Recipe Scaler & Baking Pan Converter | KitchenScaler",
  description:
    "Free online recipe calculator. Scale ingredients by servings or multiplier, convert baking pan sizes, and calculate precise quantities for any recipe.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-stone-50 text-stone-900">
        {children}
      </body>
    </html>
  );
}
