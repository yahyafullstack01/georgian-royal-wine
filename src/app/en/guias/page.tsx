import type { Metadata } from "next";
import JsonLdScript from "@/components/JsonLdScript";
import { GuideIndexContent } from "@/components/SeoIndexContent";
import { breadcrumbJsonLd, guideIndexJsonLd } from "@/lib/structuredData";

const title = "Georgian Wine Guides";
const description =
  "Guides to buying Georgian wine in Spain and Europe: qvevri wine, Saperavi, Kindzmarauli, Khvanchkara, and how home delivery works.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/en/guias",
    languages: {
      "es-ES": "/guias",
      "ru-RU": "/ru/guias",
      "en-GB": "/en/guias",
    },
  },
  openGraph: {
    title: `${title} | Georgian Royal Wine`,
    description: "Which bottle to choose and how delivery from Torrevieja works.",
    url: "/en/guias",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | Georgian Royal Wine`,
    description,
  },
};

export default function EnGuidesPage() {
  return (
    <>
      <JsonLdScript
        data={[
          guideIndexJsonLd("en"),
          breadcrumbJsonLd([
            { name: "Home", path: "/en" },
            { name: "Guides", path: "/en/guias" },
          ]),
        ]}
      />
      <GuideIndexContent />
    </>
  );
}
