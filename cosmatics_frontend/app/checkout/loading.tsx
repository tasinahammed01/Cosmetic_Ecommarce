import { Container } from "@/components/ui/container";

export default function CheckoutLoading() {
  return <Container className="min-h-[65vh] py-12"><div className="h-12 w-72 animate-pulse bg-ink/5" /><div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_.8fr]"><div className="h-[640px] animate-pulse bg-ink/5" /><div className="h-[480px] animate-pulse bg-ink/5" /></div></Container>;
}
