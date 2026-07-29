import Image from "next/image";
import Link from "next/link";
import { formatCurrency } from "@/lib/currency";
import { getLineTotal } from "@/lib/cart";
import type { CartLine } from "@/stores/commerce-store";

export function CheckoutProductItem({ line }: { line: CartLine }) {
  return <li className="grid grid-cols-[64px_minmax(0,1fr)_auto] items-center gap-3 border-b hairline py-4"><Link href={`/product/${line.slug}`} aria-label={`View ${line.name}`} className="focus-ring relative aspect-square overflow-hidden rounded-xl bg-surface-soft"><Image src={line.image} alt="" fill sizes="64px" className="object-contain p-2" /><span className="absolute right-1 top-1 grid size-5 place-items-center rounded-full bg-ink text-[.6rem] font-bold text-white">{line.quantity}</span></Link><div className="min-w-0"><p className="text-[.58rem] font-bold uppercase tracking-[.12em] text-accent">{line.brand}</p><p className="mt-1 line-clamp-2 text-xs font-semibold leading-5">{line.name}</p>{(line.variantValue || line.size) && <p className="mt-1 text-[.62rem] text-muted">{line.variantValue}{line.variantValue && line.size ? " · " : ""}{line.size}</p>}<p className="mt-1 text-[.62rem] text-muted">{formatCurrency(line.price)} each</p></div><strong className="text-xs">{formatCurrency(getLineTotal(line))}</strong></li>;
}
