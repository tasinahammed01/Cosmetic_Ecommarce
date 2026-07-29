import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export function ShopPagination({ page, pages, hrefForPage }: { page: number; pages: number; hrefForPage: (page: number) => string }) {
  if (pages <= 1) return null;
  return <nav aria-label="Shop pagination" className="mt-14 flex items-center justify-center gap-2">
    {page > 1 ? <Link href={hrefForPage(page - 1)} aria-label="Previous page" className="focus-ring grid size-11 place-items-center rounded-full border hairline"><ArrowLeft className="size-4" /></Link> : <span aria-hidden className="grid size-11 place-items-center rounded-full border hairline opacity-35"><ArrowLeft className="size-4" /></span>}
    {Array.from({ length: pages }, (_, index) => index + 1).map((number) => <Link key={number} href={hrefForPage(number)} aria-label={`Page ${number}`} aria-current={number === page ? "page" : undefined} className={`focus-ring grid size-11 place-items-center rounded-full text-xs font-bold ${number === page ? "bg-ink text-white" : "border hairline"}`}>{number}</Link>)}
    {page < pages ? <Link href={hrefForPage(page + 1)} aria-label="Next page" className="focus-ring grid size-11 place-items-center rounded-full border hairline"><ArrowRight className="size-4" /></Link> : <span aria-hidden className="grid size-11 place-items-center rounded-full border hairline opacity-35"><ArrowRight className="size-4" /></span>}
  </nav>;
}
