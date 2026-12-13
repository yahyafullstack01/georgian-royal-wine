import type { Metadata } from "next";
import JsonLdScript from "@/components/JsonLdScript";
import { CityIndexContent } from "@/components/SeoIndexContent";
import { breadcrumbJsonLd, cityIndexJsonLd } from "@/lib/structuredData";

const title = "Georgian Wine Delivery by City in Spain";
const description =
  "Georgian wine delivery to Torrevieja, Alicante, Marbella, Madrid, Barcelona, Valencia, Málaga and Benidorm. Free delivery in Spain from 1 box.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/en/vino",
    languages: {
      "es-ES": "/vino",
      "ru-RU": "/ru/vino",
      "en-GB": "/en/vino",
    },
  },
  openGraph: {
    title: `${title} | Georgian Royal Wine`,
    description:
      "Where we deliver in Spain: Costa Blanca, Madrid, Barcelona, Marbella and other cities.",
    url: "/en/vino",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | Georgian Royal Wine`,
    description,
  },
};

export default function EnCityIndexPage() {
  return (
    <>
      <JsonLdScript
        data={[
          cityIndexJsonLd("en"),
          breadcrumbJsonLd([
            { name: "Home", path: "/en" },
            { name: "Wine by city", path: "/en/vino" },
          ]),
        ]}
      />
      <CityIndexContent />
    </>
  );
}
