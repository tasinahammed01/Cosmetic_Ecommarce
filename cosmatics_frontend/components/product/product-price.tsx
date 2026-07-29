import { formatPrice } from "@/lib/utils";

export function ProductPrice({ price, previousPrice }: { price: number; previousPrice?: number }) {
  return <div className="flex flex-wrap items-center gap-2 text-sm font-bold"><span>{formatPrice(price)}</span>{previousPrice && <span className="text-xs font-medium text-muted line-through">{formatPrice(previousPrice)}</span>}</div>;
}
