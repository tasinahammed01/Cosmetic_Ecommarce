import Link from "next/link";

export function CheckoutHeader() {
  return <header className="pb-9 pt-8 sm:pb-12 sm:pt-12">
    <nav aria-label="Breadcrumb" className="text-xs text-muted"><Link href="/cart" className="focus-ring hover:text-ink">Cart</Link><span aria-hidden> / </span><span aria-current="page">Checkout</span></nav>
    <div className="mt-7 flex flex-wrap items-end justify-between gap-6"><div><p className="eyebrow text-accent">Almost yours</p><h1 className="mt-3 font-serif text-5xl font-medium sm:text-7xl">Complete your order</h1><p className="mt-4 max-w-xl text-sm leading-7 text-muted">Review your details carefully. No order or payment is created until secure server processing is connected.</p></div>
      <ol aria-label="Checkout progress" className="flex items-center gap-2 text-[.65rem] font-bold uppercase tracking-[.1em]"><li><Link href="/cart" className="focus-ring text-muted">Cart</Link></li><li aria-hidden>—</li><li aria-current="step" className="text-accent">Information</li><li aria-hidden>—</li><li className="text-muted">Payment</li></ol>
    </div>
  </header>;
}
