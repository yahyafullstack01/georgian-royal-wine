import type { Metadata } from "next";
import HomeContent from "@/components/HomeContent";
import { siteConfig } from "@/lib/seo";

const title =
  "Buy Georgian Wine Online | Delivery to Spain & Europe — Georgian Royal Wine";
const description =
  "Buy premium Georgian wine online with delivery across Spain and the rest of Europe from our warehouse in Torrevieja (Costa Blanca). Saperavi, Kindzmarauli, Mukuzani, Khvanchkara, qvevri wine and Rezo's Wine. Free delivery in Spain from 1 box.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: [...siteConfig.keywords],
  alternates: {
    canonical: "/en",
    languages: {
      "es-ES": "/",
      "ru-RU": "/ru",
      "en-GB": "/en",
    },
  },
  openGraph: {
    title,
    description,
    url: "/en",
    locale: "en_GB",
  },
};

export default function EnHome() {
  return <HomeContent />;
}
