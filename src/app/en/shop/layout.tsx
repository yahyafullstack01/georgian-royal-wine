import type { Metadata } from "next";
import JsonLdScript from "@/components/JsonLdScript";
import { siteConfig } from "@/lib/seo";
import {
  breadcrumbJsonLd,
  shopItemListJsonLd,
} from "@/lib/structuredData";

const title = "Georgian Wine Shop — Online in Spain & Europe";
const description =
  "Shop Georgian wine online: red, white and premium bottles delivered from Torrevieja, Spain. Saperavi, Kindzmarauli, Mukuzani, Khvanchkara, qvevri wine — delivery across Spain and the rest of Europe.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "buy Georgian wine online",
    "Georgian wine shop Europe",
    "Georgian wine delivery Europe",
    "Saperavi wine",
    "Kindzmarauli wine",
    "Khvanchkara wine",
    "wine gift set christmas",
    "christmas wine gift",
    "wine advent calendar",
    "free wine shipping Spain",
    "wine shipping cost Europe",
    ...siteConfig.keywords,
  ],
  alternates: {
    canonical: "/en/shop",
    languages: {
      "es-ES": "/shop",
      "ru-RU": "/ru/shop",
      "en-GB": "/en/shop",
    },
  },
  openGraph: {
    title: `${title} | Georgian Royal Wine`,
    description,
    url: "/en/shop",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | Georgian Royal Wine`,
    description,
  },
};

export default function EnShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLdScript
        data={[
          shopItemListJsonLd("en"),
          breadcrumbJsonLd([
            { name: "Home", path: "/en" },
            { name: "Shop", path: "/en/shop" },
          ]),
        ]}
      />
      {children}
    </>
  );
}
