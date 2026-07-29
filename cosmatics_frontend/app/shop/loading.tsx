import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/ui/container";

function ProductSkeleton() {
  return <div aria-hidden><div className="aspect-[.84] rounded-[1.5rem] bg-[#eee8e2]" /><div className="mt-4 h-2.5 w-20 rounded bg-ink/5" /><div className="mt-3 h-4 w-4/5 rounded bg-ink/5" /><div className="mt-3 h-3 w-24 rounded bg-ink/5" /></div>;
}

export default function ShopLoading() {
  return <><Header /><main><section className="border-b hairline bg-surface-soft"><Container className="py-12 sm:py-16"><div className="h-3 w-24 rounded bg-ink/5" /><div className="mt-8 h-16 max-w-2xl rounded bg-ink/5 sm:h-24" /><div className="mt-6 h-4 max-w-lg rounded bg-ink/5" /></Container></section><Container className="py-12"><div className="h-12 border-b hairline" /><div className="mt-8 grid gap-10 lg:grid-cols-[230px_1fr]"><aside className="hidden lg:block"><div className="h-10 border-b hairline" />{Array.from({ length: 5 }).map((_, index) => <div key={index} className="h-32 border-b hairline" />)}</aside><div><div className="h-14 border-b hairline" /><div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">{Array.from({ length: 6 }).map((_, index) => <ProductSkeleton key={index} />)}</div></div></div></Container></main><Footer /></>;
}
