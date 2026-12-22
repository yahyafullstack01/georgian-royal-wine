"use client";

import Link from "next/link";
import Image from "next/image";
import { Wine } from "@/types/wine";
import { formatPrice } from "@/lib/format";
import AddToCartButton from "./AddToCartButton";
import { useLocale } from "@/context/LocaleContext";
import { getWineContent } from "@/data/wineContent";
import { localizedHref } from "@/lib/i18n/routes";
import {
  applyHolidayDiscount,
  holidayDiscountAmount,
  HOLIDAY_DISCOUNT_PERCENT,
} from "@/lib/promotions";

interface ProductCardProps {
  wine: Wine;
}

export default function ProductCard({ wine }: ProductCardProps) {
  const { t, locale } = useLocale();
  const content = getWineContent(wine.slug, locale);
  const href = localizedHref(`/wines/${wine.slug}`, locale);

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-gold-500/15 bg-white shadow-sm ring-1 ring-gold-500/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-16px_rgba(139,51,51,0.35)] hover:ring-gold-500/40 dark:border-gold-500/15 dark:bg-stone-900 dark:shadow-stone-950/50 dark:ring-gold-500/15 dark:hover:shadow-[0_20px_40px_-16px_rgba(0,0,0,0.6)]">
      <Link
        href={href}
        className="relative aspect-[3/4] overflow-hidden bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 dark:bg-stone-950"
      >
        <Image
          src={wine.image}
          alt={content.name}
          fill
          className="object-contain px-2 pt-14 pb-2 transition-transform duration-500 group-hover:scale-105 sm:px-4 sm:pt-20 sm:pb-4"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />

        <div className="ornament-swing absolute left-3 top-0 z-10 flex flex-col items-center sm:left-4">
          {/* Hanging string + ornament cap */}
          <span className="h-3 w-[2px] bg-gold-300/80 sm:h-4" aria-hidden="true" />
          <span
            className="h-2 w-5 rounded-sm bg-gradient-to-b from-gold-300 to-gold-500 sm:h-2.5 sm:w-6"
            aria-hidden="true"
          />
          {/* Ornament ball */}
          <div className="relative -mt-0.5 flex h-14 w-14 flex-col items-center justify-center rounded-full ring-2 ring-gold-300 shadow-[0_6px_14px_rgba(0,0,0,0.4)] sm:h-16 sm:w-16 bg-[radial-gradient(circle_at_35%_30%,#ff6b6b_0%,#c0202c_55%,#7a0f18_100%)]">
            <span className="font-serif text-sm leading-none font-extrabold text-white sm:text-base">
              -{HOLIDAY_DISCOUNT_PERCENT}%
            </span>
            <span className="mt-0.5 text-[7px] font-bold tracking-wide text-gold-200 uppercase sm:text-[8px]">
              {t.home.holidayDiscountOff}
            </span>
            <span
              className="ornament-sparkle absolute -top-1 -right-1 text-[10px] text-gold-200"
              aria-hidden="true"
            >
              ✦
            </span>
            <span
              className="ornament-sparkle absolute -bottom-1 -left-1 text-[8px] text-gold-200"
              style={{ animationDelay: "0.8s" }}
              aria-hidden="true"
            >
              ✦
            </span>
          </div>
        </div>

        <div className="absolute top-2 right-2 flex flex-col items-end gap-1 sm:top-3 sm:right-3">
          <span className="max-w-[7.5rem] rounded border border-burgundy-900/15 bg-white px-1.5 py-0.5 text-right text-[9px] leading-tight font-semibold text-burgundy-900 shadow-sm sm:max-w-none sm:w-fit sm:whitespace-nowrap sm:px-2 sm:py-1 sm:text-[11px] dark:border-gold-400/60 dark:bg-stone-900 dark:text-cream-50">
            {content.classification}
          </span>
          {wine.bestseller && (
            <span className="rounded border border-gold-600/40 bg-gold-500 px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-burgundy-950 uppercase shadow-sm sm:px-2 sm:py-1 sm:text-xs">
              {t.product.cardBestseller}
            </span>
          )}
          {!wine.inStock && (
            <span className="rounded bg-burgundy-900/90 px-1.5 py-0.5 text-[10px] font-medium text-cream-100 sm:px-2 sm:py-1 sm:text-xs">
              {t.product.soldOut}
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-2.5 sm:p-4">
        <p className="text-[10px] tracking-widest text-burgundy-600 uppercase sm:text-xs dark:text-gold-400">
          {content.region}, {content.country}
        </p>
        <Link
          href={href}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 rounded-sm"
        >
          <h3 className="mt-1 font-serif text-sm leading-snug text-burgundy-950 transition-colors hover:text-burgundy-700 sm:text-lg dark:text-cream-100 dark:hover:text-gold-400">
            {content.name}
          </h3>
        </Link>
        {(content.vintage || wine.vintage) && (
          <p className="mt-0.5 text-xs text-stone-500 sm:mt-1 sm:text-sm dark:text-stone-400">
            {content.vintage ?? wine.vintage}
          </p>
        )}
        <p className="mt-2 rounded border border-green-600/20 bg-green-50 px-2 py-1 text-[10px] font-medium leading-snug text-green-800 sm:text-xs dark:border-green-500/25 dark:bg-green-950/40 dark:text-green-400">
          {t.product.cardFreeDelivery}
        </p>
        <p className="mt-1 rounded border border-gold-500/25 bg-gold-500/10 px-2 py-1 text-[10px] font-medium leading-snug text-burgundy-900 sm:text-xs dark:border-gold-500/25 dark:bg-gold-500/10 dark:text-gold-400">
          {t.product.cardCorkscrewGift}
        </p>
        <div className="mt-auto flex items-end justify-between gap-2 pt-3 sm:pt-4">
          <span className="flex flex-col gap-0.5">
            <span className="flex items-baseline gap-1.5">
              <span className="font-serif text-base text-burgundy-900 sm:text-xl dark:text-gold-400">
                {formatPrice(applyHolidayDiscount(wine.price))}
              </span>
              <span className="text-xs text-stone-400 line-through dark:text-stone-500">
                {formatPrice(wine.price)}
              </span>
            </span>
            <span className="inline-flex w-fit items-center rounded-full bg-green-600/10 px-1.5 py-0.5 text-[9px] font-semibold text-green-700 sm:text-[10px] dark:bg-green-500/15 dark:text-green-400">
              {t.product.cardYouSave.replace(
                "{amount}",
                formatPrice(holidayDiscountAmount(wine.price))
              )}
            </span>
          </span>
          <AddToCartButton wine={wine} size="sm" showPackOptions={false} />
        </div>
      </div>
    </article>
  );
}
