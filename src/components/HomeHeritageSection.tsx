"use client";

import { useLocale } from "@/context/LocaleContext";
import GeorgianDivider from "@/components/GeorgianDivider";

export default function HomeHeritageSection() {
  const { t } = useLocale();
  const h = t.home.heritage;

  return (
    <section className="border-b border-stone-200 bg-cream-50 py-16 dark:border-stone-800 dark:bg-stone-950 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-sm tracking-[0.3em] text-burgundy-600 uppercase dark:text-gold-400">
          {h.eyebrow}
        </p>
        <h2 className="mt-2 font-serif text-3xl text-burgundy-950 sm:text-4xl dark:text-cream-100">
          {h.title}
        </h2>
        <GeorgianDivider className="my-6" />
        <p className="mx-auto max-w-3xl text-base leading-relaxed text-stone-600 dark:text-stone-400">
          {h.intro}
        </p>

        <div className="mx-auto mt-12 grid max-w-3xl gap-8 text-left sm:grid-cols-2">
          <div className="rounded-lg border border-burgundy-900/10 bg-white p-6 dark:border-gold-500/10 dark:bg-stone-900">
            <h3 className="font-serif text-lg text-burgundy-900 dark:text-cream-100">
              {h.unescoTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-500 dark:text-stone-400">
              {h.unescoText}
            </p>
          </div>
          <div className="rounded-lg border border-burgundy-900/10 bg-white p-6 dark:border-gold-500/10 dark:bg-stone-900">
            <h3 className="font-serif text-lg text-burgundy-900 dark:text-cream-100">
              {h.varietiesTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-500 dark:text-stone-400">
              {h.varietiesText}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
