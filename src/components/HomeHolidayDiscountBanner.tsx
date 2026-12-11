"use client";

import Link from "next/link";
import { useLocale } from "@/context/LocaleContext";
import { localizedHref } from "@/lib/i18n/routes";
import { HOLIDAY_DISCOUNT_PERCENT } from "@/lib/promotions";
import DedMorozHeroFigure from "./DedMorozHeroFigure";

interface HomeHolidayDiscountBannerProps {
  showCta?: boolean;
}

export default function HomeHolidayDiscountBanner({
  showCta = true,
}: HomeHolidayDiscountBannerProps) {
  const { t, locale } = useLocale();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-burgundy-950 via-[#3a0f14] to-burgundy-900">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        aria-hidden="true"
      >
        <div className="absolute -top-20 left-[10%] h-64 w-64 rounded-full bg-gold-500/20 blur-3xl" />
        <div className="absolute -bottom-24 right-[8%] h-72 w-72 rounded-full bg-gold-400/15 blur-3xl" />
      </div>
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-gold-400 to-transparent"
        aria-hidden="true"
      />
      <div
        className="holiday-sweep pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div
        className={`relative mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-8 text-center sm:flex-row sm:gap-8 sm:px-6 sm:py-10 sm:text-left lg:px-8 ${
          showCta ? "sm:justify-between" : "sm:justify-center"
        }`}
      >
        <div className="flex flex-col items-center gap-5 sm:flex-row sm:gap-7">
          <div className="relative flex shrink-0 items-center justify-center">
            <span
              className="holiday-badge-ring absolute inset-0 rounded-full border-2 border-gold-400"
              aria-hidden="true"
            />
            <div className="relative flex h-24 w-24 flex-col items-center justify-center rounded-full bg-gradient-to-br from-gold-400 to-gold-600 text-burgundy-950 shadow-[0_0_40px_rgba(201,168,76,0.55)] sm:h-28 sm:w-28">
              <span className="font-serif text-3xl leading-none font-bold sm:text-4xl">
                -{HOLIDAY_DISCOUNT_PERCENT}%
              </span>
              <span className="mt-0.5 text-[9px] font-semibold tracking-[0.15em] uppercase sm:text-[10px]">
                {t.home.holidayDiscountOff}
              </span>
            </div>
          </div>
          <div>
            <p className="flex items-center justify-center gap-2 text-xs font-semibold tracking-[0.35em] text-gold-400 uppercase sm:justify-start">
              <span aria-hidden="true">✦</span>
              {t.home.holidayDiscountBadge}
              <span aria-hidden="true">✦</span>
            </p>
            <p className="mt-1.5 font-serif text-2xl leading-tight text-cream-100 sm:text-4xl">
              {t.home.holidayDiscountHeadline}
            </p>
            <p className="mt-2 text-sm text-cream-200/80 sm:text-base">
              {t.home.holidayDiscountDesc}
            </p>
          </div>
        </div>

        <div className="hidden shrink-0 md:block" aria-hidden="true">
          <DedMorozHeroFigure className="h-28 w-auto drop-shadow-[0_10px_18px_rgba(0,0,0,0.4)] lg:h-36" />
        </div>

        {showCta && (
          <Link
            href={localizedHref("/shop", locale)}
            className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-gold-500 px-8 py-4 text-sm font-bold tracking-wide text-burgundy-950 uppercase shadow-[0_10px_30px_-8px_rgba(201,168,76,0.7)] transition-all hover:scale-105 hover:bg-gold-400"
          >
            {t.home.holidayDiscountCta}
            <span
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        )}
      </div>
    </section>
  );
}
