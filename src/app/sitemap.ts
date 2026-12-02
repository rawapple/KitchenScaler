import type { MetadataRoute } from "next";
import { GUIDES } from "@/data/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://kitchen-scaler-topaz.vercel.app";
  const staticRoutes = [
    "",
    "/recipe-scaler",
    "/pan-converter",
    "/measurement-converter",
    "/guides",
    "/about",
    "/contact",
    "/privacy",
  ];
  const guideRoutes = GUIDES.map((g) => `/guides/${g.slug}`);
  const allRoutes = [...staticRoutes, ...guideRoutes];
  const locales = ["en", "fr"];

  return locales.flatMap((lang) =>
    allRoutes.map((route) => ({
      url: `${baseUrl}/${lang}${route}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : route.startsWith("/guides/") ? 0.8 : 0.9,
    }))
  );
}
