/**
 * Shipping cost rules (confirmed by the business owner, exact courier
 * quote, Dec 2026):
 * - Spain: always free, regardless of quantity.
 * - Rest of Europe: exact price per bottle count, 1 to 17 bottles.
 * - 18+ bottles (3+ boxes): free.
 */
const EUROPE_SHIPPING_TABLE: Record<number, number> = {
  1: 17.5,
  2: 22.5,
  3: 29.5,
  4: 36.5,
  5: 42.5,
  6: 49.5,
  7: 51.5,
  8: 53.5,
  9: 55.5,
  10: 57.5,
  11: 59.5,
  12: 64.5,
  13: 66.5,
  14: 68.5,
  15: 70.5,
  16: 72.5,
  17: 74.5,
};

export function calculateShippingCost(
  country: string,
  totalBottles: number
): number {
  if (country === "Spain") return 0;
  if (totalBottles <= 0) return 0;
  if (totalBottles >= 18) return 0;
  return EUROPE_SHIPPING_TABLE[totalBottles];
}
