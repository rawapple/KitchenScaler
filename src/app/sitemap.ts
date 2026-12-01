import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://kitchen-scaler-topaz.vercel.app/en";
  const routes = [
    "",
    "/recipe-scaler",
    "/pan-converter",
    "/measurement-converter",
  ];
  const locales = ["en", "fr"];

  return locales.flatMap((lang) =>
    routes.map((route) => ({
      url: `${baseUrl}/${lang}${route}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : 0.9,
    }))
  );
}
