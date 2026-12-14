"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/context/LocaleContext";
import { localizedHref } from "@/lib/i18n/routes";
import { HOLIDAY_DISCOUNT_PERCENT } from "@/lib/promotions";

interface HomeHolidayDiscountBannerProps {
  showCta?: boolean;
}

export default function HomeHolidayDiscountBanner({
  showCta = true,
}: HomeHolidayDiscountBannerProps) {
  const { t, locale } = useLocale();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#5c0a12] via-[#8b1219] to-[#4a0810]">
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        aria-hidden="true"
      >
        <div className="absolute -top-24 left-[6%] h-72 w-72 rounded-full bg-gold-400/20 blur-3xl" />
        <div className="absolute -bottom-28 right-[12%] h-80 w-80 rounded-full bg-gold-500/15 blur-3xl" />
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
        className="holiday-snow pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex min-h-[280px] max-w-7xl flex-col items-center px-4 pt-8 pb-2 sm:px-6 sm:pt-10 lg:min-h-[320px] lg:flex-row lg:items-end lg:justify-between lg:px-8 lg:pt-8 lg:pb-0">
        {/* Copy */}
        <div className="relative z-10 flex max-w-xl flex-col items-center text-center lg:items-start lg:pb-12 lg:text-left">
          <p className="flex items-center justify-center gap-2 text-xs font-semibold tracking-[0.35em] text-gold-300 uppercase lg:justify-start">
            <span aria-hidden="true">✦</span>
            {t.home.holidayDiscountBadge}
            <span aria-hidden="true">✦</span>
          </p>
          <p className="mt-2 font-serif text-3xl leading-tight text-cream-50 sm:text-4xl lg:text-5xl">
            {t.home.holidayDiscountHeadline}
          </p>
          <p className="mt-2 text-sm text-cream-100/85 sm:text-base">
            {t.home.holidayDiscountDesc}
          </p>

          {showCta && (
            <Link
              href={localizedHref("/shop", locale)}
              className="group mt-5 inline-flex shrink-0 items-center gap-3 rounded-full bg-gold-500 px-8 py-3.5 text-sm font-bold tracking-wide text-burgundy-950 uppercase shadow-[0_10px_30px_-8px_rgba(201,168,76,0.7)] transition-all hover:scale-105 hover:bg-gold-400"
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

        {/* Ded Moroz from the corner with gift box → lid opens → -7% pops out */}
        <div
          className="holiday-santa-peek relative -mr-2 -mb-1 h-[250px] w-[min(100%,360px)] shrink-0 sm:-mr-4 sm:h-[290px] sm:w-[400px] lg:-mr-6 lg:h-[340px] lg:w-[440px]"
          aria-hidden="true"
        >
          <Image
            src="/home/ded-moroz-box.png"
            alt=""
            fill
            priority
            sizes="(max-width: 1024px) 360px, 440px"
            className="object-contain object-right-bottom drop-shadow-[0_18px_36px_rgba(0,0,0,0.5)]"
          />

          {/* Animated lid over the gift box in his hands */}
          <div className="holiday-box-lid absolute bottom-[18%] left-[36%] z-20 h-[28px] w-[78px] sm:bottom-[17%] sm:left-[38%] sm:h-[32px] sm:w-[90px]">
            <div className="relative h-full w-full rounded-sm bg-gradient-to-b from-[#e8c96a] via-[#c9a24d] to-[#8a6420] shadow-[0_4px_12px_rgba(0,0,0,0.4)]">
              <div className="absolute inset-x-[36%] top-0 bottom-0 bg-gradient-to-b from-[#ffe9a8] via-[#d4af37] to-[#a67c2a]" />
              <div className="absolute -top-3 left-1/2 flex -translate-x-1/2 items-end gap-0.5">
                <span className="h-3.5 w-5 -rotate-[-26deg] rounded-full bg-gradient-to-br from-[#ffe9a8] to-[#b8860b]" />
                <span className="mb-0.5 h-2.5 w-2.5 rounded-full bg-gradient-to-br from-[#fff3c4] to-[#d4af37]" />
                <span className="h-3.5 w-5 rotate-[-26deg] rounded-full bg-gradient-to-br from-[#ffe9a8] to-[#b8860b]" />
              </div>
            </div>
          </div>

          <span className="holiday-spark holiday-spark-a absolute top-[28%] left-[40%] z-20" />
          <span className="holiday-spark holiday-spark-b absolute top-[24%] left-[55%] z-20" />
          <span className="holiday-spark holiday-spark-c absolute top-[34%] left-[32%] z-20" />

          {/* -7% OFF jumps out of the gift box */}
          <div className="holiday-surprise-pop absolute top-[10%] left-[48%] z-30 sm:top-[8%] sm:left-[50%]">
            <span className="holiday-badge-ring absolute inset-[-6px] rounded-full border-2 border-gold-300" />
            <div className="relative flex h-[4.75rem] w-[4.75rem] flex-col items-center justify-center rounded-full bg-gradient-to-br from-gold-300 via-gold-400 to-gold-600 text-burgundy-950 shadow-[0_0_36px_rgba(201,168,76,0.85)] sm:h-[5.5rem] sm:w-[5.5rem]">
              <span className="font-serif text-2xl leading-none font-bold sm:text-3xl">
                -{HOLIDAY_DISCOUNT_PERCENT}%
              </span>
              <span className="mt-0.5 text-[8px] font-semibold tracking-[0.14em] uppercase sm:text-[9px]">
                {t.home.holidayDiscountOff}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
