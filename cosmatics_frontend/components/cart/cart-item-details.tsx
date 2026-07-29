import Link from "next/link";
import type { CartLine } from "@/stores/commerce-store";

export function CartItemDetails({ line }: { line: CartLine }) {
  return <><p className="eyebrow text-[.58rem] text-accent">{line.brand}</p><h2 className="mt-1 font-serif text-xl font-semibold leading-tight sm:text-2xl"><Link className="focus-ring" href={`/product/${line.slug}`}>{line.name}</Link></h2>{(line.variantValue || line.size) && <p className="mt-2 text-xs text-muted">{line.variantName && `${line.variantName}: `}{line.variantValue}{line.variantValue && line.size ? " · " : ""}{line.size}</p>}</>;
}
