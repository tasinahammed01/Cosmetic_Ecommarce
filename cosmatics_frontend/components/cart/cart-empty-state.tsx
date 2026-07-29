import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";

export function CartEmptyState({ wishlistCount }: { wishlistCount: number }) {
  return <section className="grid min-h-[45vh] place-items-center py-16 text-center"><div><ShoppingBag className="mx-auto size-10 text-accent" /><h2 className="mt-6 font-serif text-4xl font-medium sm:text-5xl">Your beauty bag is empty</h2><p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-muted">Discover skin, makeup and fragrance favorites selected for every ritual.</p><div className="mt-8 flex flex-wrap justify-center gap-4"><ButtonLink href="/shop">Continue shopping</ButtonLink>{wishlistCount > 0 && <Link href="/wishlist" className="focus-ring inline-flex min-h-12 items-center underline underline-offset-4">View wishlist ({wishlistCount})</Link>}</div></div></section>;
}
