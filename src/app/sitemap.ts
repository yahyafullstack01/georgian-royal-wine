import type { MetadataRoute } from "next";
import { cities, guides } from "@/data/localSeo";
import { wines } from "@/data/wines";
import { siteConfig } from "@/lib/seo";

/** Locale prefixes with a real, indexable route tree. Keep in sync with src/proxy.ts. */
const LOCALE_PREFIXES = ["", "/ru", "/en"] as const;

function hreflangFor(path: string) {
  return {
    "es-ES": `${siteConfig.url}${path}`,
    "ru-RU": `${siteConfig.url}/ru${path}`,
    "en-GB": `${siteConfig.url}/en${path}`,
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    "",
    "/shop",
    "/about",
    "/contact",
    "/delivery",
    "/testimonials",
    "/politica-privacidad",
    "/politica-devoluciones",
  ].map((path) => ({
    url: `${siteConfig.url}${path}`,
    changeFrequency: path === "" || path === "/shop" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/shop" ? 0.9 : 0.7,
    ...(path === "" || path === "/shop"
      ? { alternates: { languages: hreflangFor(path) } }
      : {}),
  }));

  const localizedHomeAndShop: MetadataRoute.Sitemap = LOCALE_PREFIXES.filter(
    (prefix) => prefix !== ""
  ).flatMap((prefix) =>
    ["", "/shop"].map((path) => ({
      url: `${siteConfig.url}${prefix}${path}`,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.9,
      alternates: { languages: hreflangFor(path) },
    }))
  );

  const winePages: MetadataRoute.Sitemap = wines.flatMap((wine) =>
    LOCALE_PREFIXES.map((prefix) => ({
      url: `${siteConfig.url}${prefix}/wines/${wine.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: { languages: hreflangFor(`/wines/${wine.slug}`) },
    }))
  );

  const cityPaths = ["", ...cities.map((city) => `/${city.slug}`)];
  const cityPages: MetadataRoute.Sitemap = cityPaths.flatMap((suffix) =>
    LOCALE_PREFIXES.map((prefix) => ({
      url: `${siteConfig.url}${prefix}/vino${suffix}`,
      changeFrequency: "monthly" as const,
      priority: suffix === "" ? 0.8 : 0.75,
      alternates: { languages: hreflangFor(`/vino${suffix}`) },
    }))
  );

  const guidePaths = ["", ...guides.map((guide) => `/${guide.slug}`)];
  const guidePages: MetadataRoute.Sitemap = guidePaths.flatMap((suffix) =>
    LOCALE_PREFIXES.map((prefix) => ({
      url: `${siteConfig.url}${prefix}/guias${suffix}`,
      changeFrequency: "monthly" as const,
      priority: suffix === "" ? 0.7 : 0.65,
      alternates: { languages: hreflangFor(`/guias${suffix}`) },
    }))
  );

  return [
    ...staticPages,
    ...localizedHomeAndShop,
    ...winePages,
    ...cityPages,
    ...guidePages,
  ];
}
