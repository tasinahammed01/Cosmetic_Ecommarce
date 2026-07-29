import type { CartLine } from "@/stores/commerce-store";
import { DELIVERY_RATES, type DeliveryLocation } from "@/data/commerce-config";

export const getItemCount = (lines: CartLine[]) => lines.reduce((sum, line) => sum + line.quantity, 0);
export const getLineTotal = (line: CartLine) => line.price * line.quantity;
export const getSubtotal = (lines: CartLine[]) => lines.reduce((sum, line) => sum + getLineTotal(line), 0);
export const getProductSavings = (lines: CartLine[]) => lines.reduce((sum, line) => sum + Math.max(0, (line.compareAtPrice ?? line.price) - line.price) * line.quantity, 0);
export const getCouponDiscount = (code: string | null, subtotal: number) => {
  if (code === "BEAUTY10") return Math.min(Math.floor(subtotal * 0.1), 500);
  if (code === "WELCOME200" && subtotal >= 2000) return 200;
  return 0;
};
export const getDeliveryCharge = (location: DeliveryLocation, code: string | null) =>
  code === "FREEDHAKA" && location === "insideDhaka" ? 0 : DELIVERY_RATES[location];
export const getGrandTotal = (subtotal: number, couponDiscount: number, delivery: number) =>
  Math.max(0, subtotal - couponDiscount + delivery);

export const COUPON_CODES = ["BEAUTY10", "WELCOME200", "FREEDHAKA"] as const;
export type CouponCode = typeof COUPON_CODES[number];
export function validateCoupon(code: string, subtotal: number): { valid: true; code: CouponCode } | { valid: false; error: string } {
  const normalized = code.trim().toUpperCase();
  if (!COUPON_CODES.includes(normalized as CouponCode)) return { valid: false, error: "That demo code is not recognised." };
  if (normalized === "WELCOME200" && subtotal < 2000) return { valid: false, error: "WELCOME200 requires a subtotal of ৳2,000." };
  return { valid: true, code: normalized as CouponCode };
}
