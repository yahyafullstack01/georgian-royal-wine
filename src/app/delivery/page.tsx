import type { Metadata } from "next";
import DeliveryPageContent from "@/components/DeliveryPageContent";
import JsonLdScript from "@/components/JsonLdScript";
import { siteConfig } from "@/lib/seo";
import { breadcrumbJsonLd, deliveryFaqs, faqJsonLd } from "@/lib/structuredData";

export const metadata: Metadata = {
  title: "Envío de vino a domicilio gratis en España",
  description:
    "Envío de vino a domicilio gratis en toda España desde Torrevieja: Madrid, Barcelona, Marbella, Valencia, Málaga y el resto del país, sin condiciones.",
  keywords: [
    "envio vino a domicilio",
    "entrega vino a domicilio España",
    "envio gratis vino",
    "envío gratis vino toda España",
    "wine delivery Spain",
    "free wine shipping Spain",
    "entrega vino Torrevieja",
    "envio vino Madrid",
    "envio vino Barcelona",
    "envio vino Marbella",
    "coste envío vino Europa",
    "wine shipping cost Europe",
    ...siteConfig.keywords,
  ],
  alternates: { canonical: "/delivery" },
  openGraph: {
    title: "Envío de vino a domicilio gratis en España | Georgian Royal Wine",
    description:
      "Entrega gratuita en toda España, en cualquier pedido, desde nuestro almacén en Torrevieja.",
    url: "/delivery",
  },
};

export default function DeliveryPage() {
  return (
    <>
      <JsonLdScript
        data={[
          faqJsonLd(deliveryFaqs),
          breadcrumbJsonLd([
            { name: "Inicio", path: "/" },
            { name: "Entrega", path: "/delivery" },
          ]),
        ]}
      />
      <DeliveryPageContent />
    </>
  );
}
