import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CityArticle } from "@/components/SeoArticle";
import JsonLdScript from "@/components/JsonLdScript";
import { cities, getCity, getCityContent } from "@/data/localSeo";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/structuredData";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return cities.map((city) => ({ slug: city.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const content = getCityContent(slug, "en");
  if (!content) return { title: "City not found" };
  return {
    title: { absolute: content.title },
    description: content.description,
    alternates: {
      canonical: `/en/vino/${slug}`,
      languages: {
        "es-ES": `/vino/${slug}`,
        "ru-RU": `/ru/vino/${slug}`,
        "en-GB": `/en/vino/${slug}`,
      },
    },
    openGraph: {
      title: content.title,
      description: content.description,
      url: `/en/vino/${slug}`,
      locale: "en_GB",
    },
    twitter: {
      card: "summary_large_image",
      title: content.title,
      description: content.description,
    },
  };
}

export default async function EnCityPage({ params }: Props) {
  const { slug } = await params;
  const city = getCity(slug);
  const content = getCityContent(slug, "en");
  if (!city || !content) notFound();

  return (
    <>
      <JsonLdScript
        data={[
          faqJsonLd(content.faqs),
          breadcrumbJsonLd([
            { name: "Home", path: "/en" },
            { name: "Wine by city", path: "/en/vino" },
            { name: city.name, path: `/en/vino/${city.slug}` },
          ]),
        ]}
      />
      <CityArticle slug={slug} />
    </>
  );
}
