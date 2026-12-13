import type { Metadata } from "next";
import HomeContent from "@/components/HomeContent";
import { siteConfig } from "@/lib/seo";

// Seasonal: remove the "-7%" wording once the Christmas/New Year campaign
// ends (src/lib/promotions.ts).
const title =
  "Buy Georgian Wine Online -7% Christmas & New Year | Georgian Royal Wine";
const description =
  "Buy premium Georgian wine online with delivery across Spain and the rest of Europe from Torrevieja (Costa Blanca). Christmas & New Year offer: automatic -7% on every order. Saperavi, Kindzmarauli, Mukuzani, Khvanchkara, qvevri wine and Rezo's Wine.";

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
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function EnHome() {
  return <HomeContent />;
}
