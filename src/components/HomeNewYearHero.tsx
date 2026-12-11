"use client";

import Link from "next/link";
import { useLocale } from "@/context/LocaleContext";
import { localizedHref } from "@/lib/i18n/routes";
import { HOLIDAY_DISCOUNT_PERCENT } from "@/lib/promotions";
import DedMorozHeroFigure from "./DedMorozHeroFigure";

export default function HomeNewYearHero() {
  const { t, locale } = useLocale();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-burgundy-950 via-[#3a0f14] to-burgundy-900">
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        aria-hidden="true"
      >
        <div className="absolute -top-24 left-[8%] h-72 w-72 rounded-full bg-gold-500/20 blur-3xl" />
        <div className="absolute -bottom-28 right-[6%] h-80 w-80 rounded-full bg-gold-400/15 blur-3xl" />
      </div>
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-gold-400 to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-24">
        <div className="ny-hero-text-rise order-2 text-center lg:order-1 lg:text-left">
          <p className="flex items-center justify-center gap-2 text-xs font-semibold tracking-[0.35em] text-gold-400 uppercase lg:justify-start">
            <span aria-hidden="true">✦</span>
            {t.home.nyHeroEyebrow}
            <span aria-hidden="true">✦</span>
          </p>
          <h2 className="mt-3 font-serif text-3xl leading-tight text-cream-100 sm:text-5xl lg:text-6xl">
            {t.home.nyHeroTitle}
          </h2>
          <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-cream-200/80 sm:text-lg lg:mx-0">
            {t.home.nyHeroDesc}
          </p>
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-burgundy-950/60 px-4 py-1.5">
            <span className="font-serif text-lg font-bold text-gold-400">
              -{HOLIDAY_DISCOUNT_PERCENT}%
            </span>
            <span className="text-xs tracking-wide text-cream-200/80 uppercase">
              {t.home.holidayDiscountOff}
            </span>
          </div>
          <div className="mt-8">
            <Link
              href={localizedHref("/shop", locale)}
              className="inline-flex items-center gap-3 rounded-full bg-gold-500 px-8 py-4 text-sm font-bold tracking-wide text-burgundy-950 uppercase shadow-[0_10px_30px_-8px_rgba(201,168,76,0.7)] transition-all hover:scale-105 hover:bg-gold-400"
            >
              {t.home.nyHeroCta}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div className="ny-hero-figure-rise order-1 flex justify-center lg:order-2 lg:justify-end">
          <DedMorozHeroFigure className="h-[320px] w-auto drop-shadow-[0_24px_40px_rgba(0,0,0,0.45)] sm:h-[400px] lg:h-[460px]" />
        </div>
      </div>
    </section>
  );
}
