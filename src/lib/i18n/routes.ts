import type { Locale } from "@/lib/i18n/translations";

const PREFIXABLE_PREFIXES = ["/wines/", "/vino/", "/guias/"];
const PREFIXABLE_EXACT = ["/", "/shop", "/vino", "/guias"];

/**
 * Locales that have a real, indexable route tree (e.g. /ru, /en).
 * Keep in sync with src/app/<prefix>/** and src/proxy.ts.
 */
const LOCALIZED_PREFIXES: Partial<Record<Locale, string>> = {
  ru: "/ru",
  en: "/en",
};

function prefixFor(locale: Locale): string | null {
  return LOCALIZED_PREFIXES[locale] ?? null;
}

export function localizedHref(path: string, locale: Locale): string {
  const prefix = prefixFor(locale);
  if (!prefix) return path;

  const [pathname, query] = path.split("?");
  let prefixed = pathname;

  if (pathname === "/") prefixed = prefix;
  else if (PREFIXABLE_EXACT.includes(pathname)) prefixed = `${prefix}${pathname}`;
  else if (PREFIXABLE_PREFIXES.some((p) => pathname.startsWith(p)))
    prefixed = `${prefix}${pathname}`;

  if (prefixed === pathname) return path;
  return query ? `${prefixed}?${query}` : prefixed;
}

/** Strips a known locale prefix (e.g. /ru, /en) to get the default (Spanish) path. */
export function unlocalizedHref(path: string): string {
  for (const prefix of Object.values(LOCALIZED_PREFIXES)) {
    if (path === prefix) return "/";
    if (path.startsWith(`${prefix}/`)) return path.slice(prefix.length);
  }
  return path;
}

/** True if this pathname has a dedicated route under some locale prefix. */
export function hasLocalizedRoute(pathname: string): boolean {
  return (
    PREFIXABLE_EXACT.includes(pathname) ||
    PREFIXABLE_PREFIXES.some((p) => pathname.startsWith(p))
  );
}
