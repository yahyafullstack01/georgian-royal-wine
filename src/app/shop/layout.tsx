import type { Metadata } from "next";
import JsonLdScript from "@/components/JsonLdScript";
import { siteConfig } from "@/lib/seo";
import {
  breadcrumbJsonLd,
  shopItemListJsonLd,
} from "@/lib/structuredData";

export const metadata: Metadata = {
  title: "Tienda de vinos online en España",
  description:
    "Tienda de vinos online en España: compra vino tinto, blanco y premium con envío desde Torrevieja. Ideal para regalar en Navidad o Reyes. Saperavi, Kindzmarauli, Mukuzani, Khvanchkara, qvevri y más — Madrid, Barcelona, Marbella y toda España.",
  keywords: [
    "tienda de vinos online",
    "comprar vino online España",
    "mejor vino España",
    "caja de vino online",
    "vino tinto bueno",
    "Saperavi",
    "Kindzmarauli",
    "wine shop Spain",
    "купить вино онлайн Испания",
    "regalo de vino navidad",
    "vino para reyes magos",
    "cesta de vino navidad",
    "envío gratis vino España",
    "envío gratis toda España",
    ...siteConfig.keywords,
  ],
  alternates: {
    canonical: "/shop",
    languages: {
      "es-ES": "/shop",
      "ru-RU": "/ru/shop",
      "en-GB": "/en/shop",
    },
  },
  openGraph: {
    title: "Tienda de vinos online en España | Georgian Royal Wine",
    description:
      "Compra vino online en España. Catálogo premium con envío desde Torrevieja a toda España.",
    url: "/shop",
  },
};

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLdScript
        data={[
          shopItemListJsonLd(),
          breadcrumbJsonLd([
            { name: "Inicio", path: "/" },
            { name: "Tienda", path: "/shop" },
          ]),
        ]}
      />
      {children}
    </>
  );
}
