export const HOLIDAY_DISCOUNT_PERCENT = 7;

export const HOLIDAY_DISCOUNT_COUPON_ID = "ny-xmas-7-2026";

export function holidayDiscountAmount(amount: number): number {
  return Math.round(amount * (HOLIDAY_DISCOUNT_PERCENT / 100) * 100) / 100;
}

export function applyHolidayDiscount(amount: number): number {
  return Math.round((amount - holidayDiscountAmount(amount)) * 100) / 100;
}
