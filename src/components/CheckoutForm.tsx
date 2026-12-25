"use client";

import { useEffect, useRef, useState, FormEvent } from "react";
import { useCart } from "@/context/CartContext";
import { useLocale } from "@/context/LocaleContext";
import { CheckoutFormData, CustomerType } from "@/types/wine";
import { formatPrice } from "@/lib/format";
import type { OrderRequestPayload } from "@/lib/order";
import { getWineContent } from "@/data/wineContent";
import { trackEvent } from "@/lib/analytics";
import {
  bottlesFree,
  bottlesPaid,
  bottlesShipped,
  boxUnitPrice,
  lineTotal,
} from "@/lib/packing";
import { applyHolidayDiscount, holidayDiscountAmount } from "@/lib/promotions";
import { calculateShippingCost } from "@/lib/shipping";
import Image from "next/image";
import Link from "next/link";

const EUROPEAN_COUNTRIES = [
  "Germany",
  "France",
  "Italy",
  "Spain",
  "Netherlands",
  "Belgium",
  "Poland",
  "Austria",
  "Czech Republic",
  "Romania",
  "Portugal",
  "Sweden",
  "Denmark",
  "Finland",
  "Ireland",
  "Greece",
  "Hungary",
  "Slovakia",
  "Bulgaria",
  "Croatia",
  "Lithuania",
  "Slovenia",
  "Latvia",
  "Estonia",
  "Luxembourg",
  "Georgia",
  "United Kingdom",
  "Other",
];

export default function CheckoutForm() {
  const { items, totalPrice } = useCart();
  const { t, locale } = useLocale();
  const totalBoxes = items.reduce((sum, item) => sum + item.boxes, 0);
  // Delivery in Spain is always free; a box additionally includes a free
  // corkscrew, which is the only thing still gated on this flag.
  const hasBox = totalBoxes >= 1;
  const [status, setStatus] = useState<"idle" | "processing" | "error">(
    "idle"
  );
  const hasTrackedBeginCheckout = useRef(false);

  useEffect(() => {
    if (hasTrackedBeginCheckout.current || items.length === 0) return;
    hasTrackedBeginCheckout.current = true;
    trackEvent("begin_checkout", {
      currency: "EUR",
      value: totalPrice,
      items: items.map((item) => ({
        item_id: item.wine.slug,
        item_name: getWineContent(item.wine.slug, locale).name,
        price: item.wine.price,
        item_category: item.wine.category,
      })),
    });
    // Fire once when the checkout page first has items, regardless of later re-renders.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const [errorMessage, setErrorMessage] = useState("");
  const [form, setForm] = useState<CheckoutFormData>({
    customerType: "individual",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    businessType: "",
    address: "",
    houseNumber: "",
    apartment: "",
    city: "",
    state: "",
    zip: "",
    country: "Spain",
    notes: "",
  });

  const isBusiness = form.customerType === "business";
  const totalBottlesShipped = items.reduce(
    (sum, item) => sum + bottlesShipped(item.bottles, item.boxes),
    0
  );
  const shippingCost = calculateShippingCost(form.country, totalBottlesShipped);
  const grandTotal = applyHolidayDiscount(totalPrice) + shippingCost;

  const setCustomerType = (customerType: CustomerType) => {
    setForm((prev) => ({
      ...prev,
      customerType,
      company: customerType === "individual" ? "" : prev.company,
      businessType: customerType === "individual" ? "" : prev.businessType,
    }));
  };

  const businessTypeOptions = [
    { value: "restaurant", label: t.checkout.businessRestaurant },
    { value: "retailer", label: t.checkout.businessRetailer },
    { value: "distributor", label: t.checkout.businessDistributor },
    { value: "partner", label: t.checkout.businessPartner },
    { value: "other", label: t.checkout.businessOther },
  ] as const;

  const typeButtonClass = (active: boolean) =>
    `rounded-lg border p-4 text-left transition-colors ${
      active
        ? "border-gold-500 bg-gold-500/10 ring-1 ring-gold-500/40 dark:bg-gold-500/15"
        : "border-stone-200 bg-white hover:border-burgundy-300 dark:border-stone-600 dark:bg-stone-800 dark:hover:border-gold-500/40"
    }`;

  const inputClass =
    "w-full rounded border border-stone-300 bg-white px-4 py-3 text-stone-800 placeholder:text-stone-400 focus:border-burgundy-700 focus:outline-none focus:ring-1 focus:ring-burgundy-700 dark:border-stone-600 dark:bg-stone-800 dark:text-cream-100 dark:placeholder:text-stone-500 dark:focus:border-gold-500 dark:focus:ring-gold-500";

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("processing");
    setErrorMessage("");

    const payload: OrderRequestPayload = {
      customer: form,
      items: items.map((item) => {
        const content = getWineContent(item.wine.slug, locale);
        return {
          name: content.name,
          slug: item.wine.slug,
          vintage: item.wine.vintage,
          region: content.region,
          bottles: item.bottles,
          boxes: item.boxes,
          bottlesPaid: bottlesPaid(item.bottles, item.boxes),
          bottlesFree: bottlesFree(item.boxes),
          bottlesTotal: bottlesShipped(item.bottles, item.boxes),
          unitBottlePrice: item.wine.price,
          unitBoxPrice: boxUnitPrice(item.wine),
          lineTotal: applyHolidayDiscount(
            lineTotal(item.wine, item.bottles, item.boxes)
          ),
        };
      }),
      subtotal: applyHolidayDiscount(totalPrice),
      shippingCost,
    };

    // GA4 standard ecommerce funnel steps between begin_checkout and
    // purchase. We don't have separate on-site screens for these (shipping
    // and payment are both captured on this one form, then the customer
    // continues to Stripe's hosted page), so both fire together right at
    // submission — the moment the customer has supplied shipping details
    // and is proceeding to enter payment.
    const grandTotalForTracking = applyHolidayDiscount(totalPrice) + shippingCost;
    trackEvent("add_shipping_info", {
      currency: "EUR",
      value: grandTotalForTracking,
      shipping_tier: shippingCost === 0 ? "free" : "paid",
    });
    trackEvent("add_payment_info", {
      currency: "EUR",
      value: grandTotalForTracking,
      payment_type: "card",
    });

    try {
      const response = await fetch("/api/checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.url) {
        throw new Error(data.error ?? t.checkout.error);
      }

      window.location.href = data.url;
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : t.checkout.error
      );
    }
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-5">
      <div className="order-2 space-y-8 lg:order-1 lg:col-span-3">
        <p className="rounded-lg border border-gold-500/20 bg-cream-100 px-4 py-3 text-sm text-stone-600 dark:border-gold-500/15 dark:bg-stone-900 dark:text-stone-300">
          {t.checkout.orderRequestInfo}
        </p>

        <section className="rounded-lg border border-stone-200 bg-white p-6 dark:border-stone-700 dark:bg-stone-900">
          <h2 className="font-serif text-xl text-burgundy-950 dark:text-cream-100">
            {t.checkout.contactInfo}
          </h2>

          <p className="mt-4 text-sm font-medium text-stone-700 dark:text-stone-300">
            {t.checkout.customerTypeLabel}
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setCustomerType("business")}
              className={typeButtonClass(isBusiness)}
            >
              <span className="block font-medium text-burgundy-950 dark:text-cream-100">
                {t.checkout.customerBusiness}
              </span>
              <span className="mt-1 block text-xs text-stone-500 dark:text-stone-400">
                {t.checkout.customerBusinessDesc}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setCustomerType("individual")}
              className={typeButtonClass(!isBusiness)}
            >
              <span className="block font-medium text-burgundy-950 dark:text-cream-100">
                {t.checkout.customerIndividual}
              </span>
              <span className="mt-1 block text-xs text-stone-500 dark:text-stone-400">
                {t.checkout.customerIndividualDesc}
              </span>
            </button>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="firstName"
                className="mb-1.5 block text-sm font-medium text-stone-700 dark:text-stone-300"
              >
                {t.checkout.firstName}
              </label>
              <input
                id="firstName"
                required
                value={form.firstName}
                onChange={(e) =>
                  setForm({ ...form, firstName: e.target.value })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label
                htmlFor="lastName"
                className="mb-1.5 block text-sm font-medium text-stone-700 dark:text-stone-300"
              >
                {t.checkout.lastName}
              </label>
              <input
                id="lastName"
                required
                value={form.lastName}
                onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label
                htmlFor="checkout-email"
                className="mb-1.5 block text-sm font-medium text-stone-700 dark:text-stone-300"
              >
                {t.checkout.email}
              </label>
              <input
                id="checkout-email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label
                htmlFor="checkout-phone"
                className="mb-1.5 block text-sm font-medium text-stone-700 dark:text-stone-300"
              >
                {t.checkout.phone}
              </label>
              <input
                id="checkout-phone"
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className={inputClass}
              />
            </div>
            {isBusiness && (
              <>
                <div className="sm:col-span-2">
                  <label
                    htmlFor="company"
                    className="mb-1.5 block text-sm font-medium text-stone-700 dark:text-stone-300"
                  >
                    {t.checkout.company}
                  </label>
                  <input
                    id="company"
                    required
                    value={form.company}
                    onChange={(e) =>
                      setForm({ ...form, company: e.target.value })
                    }
                    placeholder={t.checkout.companyPlaceholder}
                    className={inputClass}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label
                    htmlFor="businessType"
                    className="mb-1.5 block text-sm font-medium text-stone-700 dark:text-stone-300"
                  >
                    {t.checkout.businessType}
                  </label>
                  <select
                    id="businessType"
                    required
                    value={form.businessType}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        businessType: e.target
                          .value as CheckoutFormData["businessType"],
                      })
                    }
                    className={inputClass}
                  >
                    <option value="">{t.checkout.businessTypePlaceholder}</option>
                    {businessTypeOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </>
            )}
          </div>
        </section>

        <section className="rounded-lg border border-stone-200 bg-white p-6 dark:border-stone-700 dark:bg-stone-900">
          <h2 className="font-serif text-xl text-burgundy-950 dark:text-cream-100">
            {t.checkout.shippingAddress}
          </h2>
          <div className="mt-4 space-y-4">
            <div>
              <label
                htmlFor="address"
                className="mb-1.5 block text-sm font-medium text-stone-700 dark:text-stone-300"
              >
                {t.checkout.street}
              </label>
              <input
                id="address"
                required
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className={inputClass}
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="houseNumber"
                  className="mb-1.5 block text-sm font-medium text-stone-700 dark:text-stone-300"
                >
                  {t.checkout.houseNumber}
                </label>
                <input
                  id="houseNumber"
                  required
                  value={form.houseNumber}
                  onChange={(e) =>
                    setForm({ ...form, houseNumber: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label
                  htmlFor="apartment"
                  className="mb-1.5 block text-sm font-medium text-stone-700 dark:text-stone-300"
                >
                  {t.checkout.apartment}
                  <span className="ml-1 font-normal text-stone-500 dark:text-stone-400">
                    ({t.checkout.apartmentHint})
                  </span>
                </label>
                <input
                  id="apartment"
                  value={form.apartment ?? ""}
                  onChange={(e) =>
                    setForm({ ...form, apartment: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="city"
                  className="mb-1.5 block text-sm font-medium text-stone-700 dark:text-stone-300"
                >
                  {t.checkout.city}
                </label>
                <input
                  id="city"
                  required
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label
                  htmlFor="state"
                  className="mb-1.5 block text-sm font-medium text-stone-700 dark:text-stone-300"
                >
                  {t.checkout.state}
                  <span className="ml-1 font-normal text-stone-500 dark:text-stone-400">
                    ({t.checkout.apartmentHint})
                  </span>
                </label>
                <input
                  id="state"
                  value={form.state}
                  onChange={(e) => setForm({ ...form, state: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label
                  htmlFor="zip"
                  className="mb-1.5 block text-sm font-medium text-stone-700 dark:text-stone-300"
                >
                  {t.checkout.zip}
                </label>
                <input
                  id="zip"
                  required
                  value={form.zip}
                  onChange={(e) => setForm({ ...form, zip: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="country"
                className="mb-1.5 block text-sm font-medium text-stone-700 dark:text-stone-300"
              >
                {t.checkout.country}
              </label>
              <select
                id="country"
                required
                value={form.country}
                onChange={(e) => setForm({ ...form, country: e.target.value })}
                className={inputClass}
              >
                {EUROPEAN_COUNTRIES.map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        <section className="rounded-lg border border-stone-200 bg-white p-6 dark:border-stone-700 dark:bg-stone-900">
          <h2 className="font-serif text-xl text-burgundy-950 dark:text-cream-100">
            {t.checkout.notes}
          </h2>
          <p className="mt-2 text-sm text-stone-500 dark:text-stone-400">
            {t.checkout.notesHint}
          </p>
          <textarea
            id="notes"
            rows={4}
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            placeholder={t.checkout.notesPlaceholder}
            className={`${inputClass} mt-4`}
          />
        </section>

        {status === "error" && (
          <p className="rounded bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-950/30 dark:text-red-400">
            {errorMessage}
          </p>
        )}

        <div className="rounded-lg border border-gold-500/20 bg-cream-100 p-6 dark:border-gold-500/15 dark:bg-stone-900">
          <p className="mb-3 text-center text-xs font-medium text-stone-600 dark:text-stone-300">
            {t.checkout.securePaymentNote}
          </p>
          <button
            type="submit"
            disabled={status === "processing"}
            className="w-full rounded bg-burgundy-900 py-4 text-sm font-medium tracking-wide text-cream-100 uppercase transition-colors hover:bg-burgundy-800 disabled:opacity-60 dark:bg-gold-500 dark:text-burgundy-950 dark:hover:bg-gold-400"
          >
            {status === "processing" ? t.checkout.processing : t.checkout.submit}
          </button>
          <p className="mt-3 text-center text-xs text-stone-500 dark:text-stone-400">
            {t.checkout.ageNotice}
          </p>
        </div>
      </div>

      <div className="order-1 h-fit rounded-lg border border-stone-200 bg-white p-6 lg:sticky lg:top-24 lg:order-2 lg:col-span-2 lg:self-start dark:border-stone-700 dark:bg-stone-900">
        <h2 className="font-serif text-xl text-burgundy-950 dark:text-cream-100">
          {t.checkout.yourOrder}
        </h2>

        <div
          className={`mt-4 rounded-lg border px-4 py-3 text-sm ${
            shippingCost === 0
              ? "border-green-500/30 bg-green-50 text-green-900 dark:border-green-500/25 dark:bg-green-950/30 dark:text-green-300"
              : "border-gold-500/30 bg-gold-500/10 text-burgundy-900 dark:border-gold-500/20 dark:bg-gold-500/10 dark:text-gold-400"
          }`}
        >
          <p className="font-medium">
            {shippingCost === 0
              ? t.cart.freeDeliveryEligible
              : t.cart.shippingToCountry
                  .replace("{country}", form.country)
                  .replace("{price}", formatPrice(shippingCost))}
          </p>
          {hasBox ? (
            <p className="mt-1.5 text-sm font-medium">{t.cart.corkscrewGiftEligible}</p>
          ) : (
            <p className="mt-1.5 text-sm">{t.product.cardCorkscrewGift}</p>
          )}
        </div>

        <div className="mt-4 max-h-64 space-y-3 overflow-y-auto">
          {items.map((item) => {
            const content = getWineContent(item.wine.slug, locale);
            const shipped = bottlesShipped(item.bottles, item.boxes);
            const free = bottlesFree(item.boxes);
            const paid = bottlesPaid(item.bottles, item.boxes);
            const detail = t.cart.comboLineSummary
              .replace("{bottles}", String(item.bottles))
              .replace("{boxes}", String(item.boxes))
              .replace("{paid}", String(paid))
              .replace("{free}", String(free))
              .replace("{total}", String(shipped));
            return (
            <div key={item.wine.id} className="flex gap-3">
              <div className="relative h-14 w-10 shrink-0 overflow-hidden rounded bg-white">
                <Image
                  src={item.wine.image}
                  alt={content.name}
                  fill
                  className="object-contain p-0.5"
                  sizes="40px"
                />
              </div>
              <div className="flex-1 text-sm">
                <p className="font-medium text-burgundy-950 dark:text-cream-100">
                  {content.name}
                </p>
                <p className="text-stone-500 dark:text-stone-400">{detail}</p>
              </div>
              <p className="text-sm font-medium">
                {formatPrice(lineTotal(item.wine, item.bottles, item.boxes))}
              </p>
            </div>
            );
          })}
        </div>

        <div className="mt-4 space-y-2 border-t border-stone-200 pt-4 text-sm dark:border-stone-700">
          <div className="flex justify-between">
            <span className="text-stone-500 dark:text-stone-400">
              {t.cart.subtotal}
            </span>
            <span>{formatPrice(totalPrice)}</span>
          </div>
          <div className="flex justify-between font-medium text-gold-600 dark:text-gold-400">
            <span>{t.cart.holidayDiscountLabel}</span>
            <span>-{formatPrice(holidayDiscountAmount(totalPrice))}</span>
          </div>
          <div className="flex justify-between">
            <span>{t.cart.shipping}</span>
            <span
              className={
                shippingCost === 0
                  ? "font-medium text-green-700 dark:text-green-400"
                  : "font-medium"
              }
            >
              {shippingCost === 0 ? t.cart.free : formatPrice(shippingCost)}
            </span>
          </div>
          <div className="flex justify-between font-medium">
            <span>{t.cart.total}</span>
            <span className="font-serif text-lg text-burgundy-900 dark:text-gold-400">
              {formatPrice(grandTotal)}
            </span>
          </div>
          <p className="text-xs text-stone-500 dark:text-stone-400">
            {t.checkout.pricingNote}
          </p>
        </div>

        <Link
          href="/cart"
          className="mt-4 block w-full rounded border border-burgundy-900/20 bg-transparent py-3 text-center text-sm font-medium tracking-wide text-burgundy-900 uppercase transition-colors hover:border-burgundy-900 hover:bg-burgundy-900/5 dark:border-gold-500/30 dark:text-gold-400 dark:hover:border-gold-400 dark:hover:bg-gold-500/10"
        >
          {t.checkout.editOrder}
        </Link>
      </div>
    </form>
  );
}
