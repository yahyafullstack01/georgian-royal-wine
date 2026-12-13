import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuideArticle } from "@/components/SeoArticle";
import JsonLdScript from "@/components/JsonLdScript";
import { getGuide, getGuideContent, guides } from "@/data/localSeo";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/structuredData";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const content = getGuideContent(slug, "en");
  if (!content) return { title: "Guide not found" };
  return {
    title: { absolute: `${content.title} | Georgian Royal Wine` },
    description: content.description,
    alternates: {
      canonical: `/en/guias/${slug}`,
      languages: {
        "es-ES": `/guias/${slug}`,
        "ru-RU": `/ru/guias/${slug}`,
        "en-GB": `/en/guias/${slug}`,
      },
    },
    openGraph: {
      title: content.title,
      description: content.description,
      url: `/en/guias/${slug}`,
      locale: "en_GB",
    },
    twitter: {
      card: "summary_large_image",
      title: content.title,
      description: content.description,
    },
  };
}

export default async function EnGuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = getGuide(slug);
  const content = getGuideContent(slug, "en");
  if (!guide || !content) notFound();

  return (
    <>
      <JsonLdScript
        data={[
          faqJsonLd(content.faqs),
          breadcrumbJsonLd([
            { name: "Home", path: "/en" },
            { name: "Guides", path: "/en/guias" },
            { name: content.title, path: `/en/guias/${slug}` },
          ]),
        ]}
      />
      <GuideArticle slug={slug} />
    </>
  );
}
