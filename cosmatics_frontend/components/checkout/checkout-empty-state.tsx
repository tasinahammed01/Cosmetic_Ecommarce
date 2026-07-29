import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";

export function CheckoutEmptyState({ wishlistCount }: { wishlistCount: number }) {
  return <section className="grid min-h-[55vh] place-items-center px-4 py-16 text-center"><div><ShoppingBag className="mx-auto size-11 text-accent" /><h1 className="mt-6 font-serif text-5xl font-medium">Your beauty bag is empty</h1><p className="mx-auto mt-4 max-w-md text-sm leading-7 text-muted">Add something you love before continuing to checkout.</p><div className="mt-8 flex flex-wrap justify-center gap-4"><ButtonLink href="/shop">Browse the shop</ButtonLink>{wishlistCount > 0 && <Link href="/wishlist" className="focus-ring inline-flex min-h-11 items-center underline underline-offset-4">View wishlist ({wishlistCount})</Link>}</div></div></section>;
}
