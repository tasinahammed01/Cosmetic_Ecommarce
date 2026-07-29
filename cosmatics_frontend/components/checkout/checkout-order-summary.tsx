import Link from "next/link";
import { formatCurrency } from "@/lib/currency";
import type { CartLine } from "@/stores/commerce-store";
import { CheckoutProductItem } from "./checkout-product-item";

export type CheckoutSummaryValues = {
  lines: CartLine[];
  itemCount: number;
  subtotal: number;
  savings: number;
  couponDiscount: number;
  delivery: number;
  grandTotal: number;
};

export function CheckoutOrderSummary({ values, coupon }: { values: CheckoutSummaryValues; coupon?: React.ReactNode }) {
  return <section aria-labelledby="checkout-summary-heading"><div className="flex items-center justify-between"><h2 id="checkout-summary-heading" className="font-serif text-3xl font-semibold">Order summary</h2><Link href="/cart" className="focus-ring min-h-11 content-center text-xs underline underline-offset-4">Edit cart</Link></div><ul className="mt-3">{values.lines.map((line) => <CheckoutProductItem key={line.lineId} line={line} />)}</ul>{coupon && <div className="mt-6">{coupon}</div>}<dl className="mt-6 space-y-3 border-t hairline pt-6 text-sm"><div className="flex justify-between"><dt>Subtotal ({values.itemCount} items)</dt><dd>{formatCurrency(values.subtotal)}</dd></div>{values.savings > 0 && <div className="flex justify-between text-[#3e714f]"><dt>Product savings</dt><dd>{formatCurrency(values.savings)}</dd></div>}{values.couponDiscount > 0 && <div className="flex justify-between text-[#3e714f]"><dt>Coupon discount</dt><dd>−{formatCurrency(values.couponDiscount)}</dd></div>}<div className="flex justify-between"><dt>Delivery</dt><dd>{values.delivery ? formatCurrency(values.delivery) : "Free"}</dd></div><div className="flex justify-between border-t hairline pt-5 text-lg font-bold"><dt>Grand total</dt><dd>{formatCurrency(values.grandTotal)}</dd></div></dl><p className="mt-4 text-[.65rem] leading-5 text-muted">Final prices, stock, coupon and delivery must be recalculated by the future order server before payment.</p></section>;
}
