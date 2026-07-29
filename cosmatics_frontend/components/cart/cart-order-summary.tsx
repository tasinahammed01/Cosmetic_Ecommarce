import Link from "next/link";
import { LockKeyhole, WalletCards } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { formatCurrency } from "@/lib/currency";

export function CartOrderSummary({ itemCount, subtotal, savings, couponDiscount, delivery, grandTotal }: { itemCount: number; subtotal: number; savings: number; couponDiscount: number; delivery: number; grandTotal: number }) {
  return <section aria-labelledby="summary-heading"><h2 id="summary-heading" className="font-serif text-3xl font-semibold">Order summary</h2><dl className="mt-6 space-y-4 text-sm"><div className="flex justify-between"><dt>Products ({itemCount})</dt><dd>{formatCurrency(subtotal)}</dd></div>{savings > 0 && <div className="flex justify-between text-[#3e714f]"><dt>Product savings</dt><dd>{formatCurrency(savings)}</dd></div>}{couponDiscount > 0 && <div className="flex justify-between text-[#3e714f]"><dt>Coupon discount</dt><dd>−{formatCurrency(couponDiscount)}</dd></div>}<div className="flex justify-between"><dt>Delivery</dt><dd>{delivery ? formatCurrency(delivery) : "Free"}</dd></div><div className="flex justify-between border-t hairline pt-5 text-lg font-bold"><dt>Grand total</dt><dd>{formatCurrency(grandTotal)}</dd></div></dl>
    <ButtonLink href="/checkout" className="mt-7 w-full">Proceed to checkout</ButtonLink><div className="mt-5 space-y-2 text-[.68rem] leading-5 text-muted"><p className="flex gap-2"><LockKeyhole className="mt-0.5 size-3.5 shrink-0" />Secure payment options are selected at checkout.</p><p className="flex gap-2"><WalletCards className="mt-0.5 size-3.5 shrink-0" />Cash on delivery · Cards · Mobile banking</p></div><Link href="/shop" className="focus-ring mt-5 inline-flex min-h-11 items-center text-xs underline underline-offset-4">Continue shopping</Link>
  </section>;
}
