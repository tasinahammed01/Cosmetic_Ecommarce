"use client";

import { SearchX } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/button";

export function EmptyResults({ onClear, hasFilters }: { onClear: () => void; hasFilters: boolean }) {
  return <div className="col-span-full rounded-[1.7rem] border hairline bg-surface-soft px-6 py-16 text-center sm:py-24"><span className="mx-auto grid size-14 place-items-center rounded-full bg-surface"><SearchX className="size-5 text-accent" /></span><h2 className="mt-6 font-serif text-4xl">Nothing quite matches</h2><p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted">{hasFilters ? "Try removing a filter or exploring the complete collection." : "This collection is being thoughtfully refreshed. Please check back soon."}</p><div className="mt-7 flex flex-wrap justify-center gap-3">{hasFilters && <Button onClick={onClear}>Clear filters</Button>}<ButtonLink href="/shop" variant="outline">Continue shopping</ButtonLink></div></div>;
}
