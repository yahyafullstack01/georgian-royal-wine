import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { wines, getWineBySlug } from "@/data/wines";
import { getWineContent } from "@/data/wineContent";
import WineDetailContent from "@/components/WineDetailContent";
import JsonLdScript from "@/components/JsonLdScript";
import { breadcrumbJsonLd, wineProductJsonLd } from "@/lib/structuredData";

interface Props {
  params: Promise<{ slug: string }>;
}

function toTitleCase(name: string) {
  return name
    .split(" ")
    .map((word) =>
      word ? word.charAt(0).toUpperCase() + word.slice(1).toLowerCase() : word
    )
    .join(" ");
}

export async function generateStaticParams() {
  return wines.map((wine) => ({ slug: wine.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const wine = getWineBySlug(slug);
  if (!wine) return { title: "Wine not found" };
  const content = getWineContent(wine.slug, "en");
  const displayName = toTitleCase(content.name);
  const title = `${displayName} — Georgian wine delivered in Spain & Europe`;
  const taste =
    content.taste?.trim() ||
    content.tastingNotes?.trim() ||
    content.aroma?.trim() ||
    content.classification;
  const description = `${displayName}: ${taste.slice(0, 140)}${taste.length > 140 ? "…" : ""} Buy online with delivery from Torrevieja across Spain and Europe.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/en/wines/${slug}`,
      languages: {
        "es-ES": `/wines/${slug}`,
        "ru-RU": `/ru/wines/${slug}`,
        "en-GB": `/en/wines/${slug}`,
      },
    },
    openGraph: {
      title,
      description,
      url: `/en/wines/${slug}`,
      locale: "en_GB",
      images: wine.image
        ? [{ url: wine.image, alt: displayName }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: wine.image ? [wine.image] : undefined,
    },
  };
}

export default async function EnWineDetailPage({ params }: Props) {
  const { slug } = await params;
  const wine = getWineBySlug(slug);

  if (!wine) notFound();

  const related = wines
    .filter((w) => w.category === wine.category && w.id !== wine.id)
    .slice(0, 3);

  const content = getWineContent(wine.slug, "en");

  return (
    <>
      <JsonLdScript
        data={[
          wineProductJsonLd(wine, "en"),
          breadcrumbJsonLd([
            { name: "Home", path: "/en" },
            { name: "Shop", path: "/en/shop" },
            { name: content.name, path: `/en/wines/${wine.slug}` },
          ]),
        ]}
      />
      <WineDetailContent wine={wine} related={related} />
    </>
  );
}
