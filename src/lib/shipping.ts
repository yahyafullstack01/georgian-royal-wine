/**
 * Shipping cost rules (confirmed by the business owner, Dec 2026):
 * - Spain: always free, regardless of quantity.
 * - Rest of Europe: tiered by total bottle count. Only a few exact points
 *   were given (1, 2, 3, 4, 5 bottles; 1 box = 6; 2 boxes = 12; 3+ boxes =
 *   18+ free) — quantities between those points use the nearest lower tier,
 *   same approximation used for the Google Merchant Center shipping table.
 */
export function calculateShippingCost(
  country: string,
  totalBottles: number
): number {
  if (country === "Spain") return 0;
  if (totalBottles <= 0) return 0;
  if (totalBottles === 1) return 17.5;
  if (totalBottles === 2) return 22.5;
  if (totalBottles === 3) return 29.5;
  if (totalBottles === 4) return 36.5;
  if (totalBottles === 5) return 42.5;
  if (totalBottles <= 11) return 49.5; // 1 box
  if (totalBottles <= 17) return 64.5; // 2 boxes
  return 0; // 3+ boxes (18+ bottles) — free
}
