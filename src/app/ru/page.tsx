import type { Metadata } from "next";
import HomeContent from "@/components/HomeContent";
import { siteConfig } from "@/lib/seo";

// Сезонное: убрать упоминание "-7%" после окончания новогодней кампании
// (src/lib/promotions.ts).
const title =
  "Грузинское вино в Испании -7% Новый год | Georgian Royal Wine";
const description =
  "Купить грузинское вино в Испании онлайн — магазин в Торревьехе (Costa Blanca). Новогодняя акция: автоматическая скидка -7% на весь заказ. Саперави, Киндзмараули, Мукузани, Хванчкара, вино из квеври и Rezo's Wine. Доставка по всей Испании.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: [...siteConfig.keywords],
  alternates: {
    canonical: "/ru",
    languages: {
      "es-ES": "/",
      "ru-RU": "/ru",
      "en-GB": "/en",
    },
  },
  openGraph: {
    title,
    description,
    url: "/ru",
    locale: "ru_RU",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RuHome() {
  return <HomeContent />;
}
