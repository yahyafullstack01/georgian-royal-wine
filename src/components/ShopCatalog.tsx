"use client";

import { useSearchParams } from "next/navigation";
import { useState, Suspense } from "react";
import { getWinesByCategory } from "@/data/wines";
import ProductCard from "@/components/ProductCard";
import { useLocale } from "@/context/LocaleContext";

function ShopContent() {
  const searchParams = useSearchParams();
  const { t } = useLocale();
  const initialCategory = searchParams.get("category") || "all";
  const [category, setCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState("featured");

  const categories = [
    { value: "all", label: t.shop.allWines },
    { value: "red", label: t.shop.red },
    { value: "white", label: t.shop.white },
    { value: "rose", label: t.shop.rose },
    { value: "rezos", label: t.shop.rezos },
    { value: "qvevri", label: t.shop.qvevri },
  ];

  let filtered = [...getWinesByCategory(category)];

  switch (sortBy) {
    case "price-low":
      filtered.sort((a, b) => a.price - b.price);
      break;
    case "price-high":
      filtered.sort((a, b) => b.price - a.price);
      break;
    case "name":
      filtered.sort((a, b) => a.slug.localeCompare(b.slug));
      break;
    default:
      filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  }

  return (
    <>
      <div className="mb-6 rounded-lg border border-gold-500/30 bg-gold-500/10 px-4 py-3 text-sm text-burgundy-900 dark:border-gold-500/20 dark:bg-gold-500/10 dark:text-gold-400">
        {t.shop.deliveryNote}
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setCategory(cat.value)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                category === cat.value
                  ? "bg-burgundy-900 text-cream-100 dark:bg-gold-500 dark:text-burgundy-950"
                  : "bg-white text-stone-600 ring-1 ring-stone-200 hover:ring-burgundy-300 dark:bg-stone-900 dark:text-stone-300 dark:ring-stone-700 dark:hover:ring-gold-500"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="rounded border border-stone-300 bg-white px-4 py-2 text-sm text-stone-700 focus:border-burgundy-700 focus:outline-none dark:border-stone-600 dark:bg-stone-900 dark:text-stone-200 dark:focus:border-gold-500"
        >
          <option value="featured">{t.shop.sortFeatured}</option>
          <option value="price-low">{t.shop.sortPriceLow}</option>
          <option value="price-high">{t.shop.sortPriceHigh}</option>
          <option value="name">{t.shop.sortName}</option>
        </select>
      </div>

      <p className="mt-4 text-sm text-stone-500 dark:text-stone-400">
        {filtered.length}{" "}
        {filtered.length === 1 ? t.shop.wine : t.shop.wines}
      </p>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((wine) => (
          <ProductCard key={wine.id} wine={wine} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="py-16 text-center text-stone-500 dark:text-stone-400">
          {t.shop.noWines}
        </p>
      )}
    </>
  );
}

function ShopSkeleton() {
  return (
    <>
      <div className="mb-6 h-11 animate-pulse rounded-lg bg-stone-100 dark:bg-stone-800" />
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="h-9 w-full max-w-md animate-pulse rounded-full bg-stone-100 dark:bg-stone-800" />
        <div className="h-9 w-32 animate-pulse rounded bg-stone-100 dark:bg-stone-800" />
      </div>
      <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="aspect-[3/4] animate-pulse rounded-lg bg-stone-100 dark:bg-stone-800"
          />
        ))}
      </div>
    </>
  );
}

export default function ShopCatalog() {
  return (
    <Suspense fallback={<ShopSkeleton />}>
      <ShopContent />
    </Suspense>
  );
}
