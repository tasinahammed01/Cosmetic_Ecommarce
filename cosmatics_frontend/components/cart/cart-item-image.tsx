import Image from "next/image";
import Link from "next/link";

export function CartItemImage({ slug, src, name }: { slug: string; src: string; name: string }) {
  return <Link href={`/product/${slug}`} aria-label={`View ${name}`} className="focus-ring relative aspect-[.86] overflow-hidden rounded-2xl bg-surface-soft"><Image src={src} alt="" fill sizes="(max-width: 639px) 96px, 132px" className="object-contain p-3" /></Link>;
}
