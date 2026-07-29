import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/ui/container";

export default function ProductLoading() {
  return (
    <>
      <Header />
      <main>
        <Container>
          <div className="h-14 border-b hairline" />
          <div className="grid gap-10 py-10 md:grid-cols-2 md:gap-12">
            <div className="aspect-[.92] animate-pulse rounded-[2rem] bg-surface-soft" />
            <div className="space-y-5 py-5"><div className="h-3 w-24 rounded bg-ink/10" /><div className="h-24 w-4/5 rounded bg-ink/10" /><div className="h-4 w-32 rounded bg-ink/10" /><div className="h-14 w-40 rounded bg-ink/10" /><div className="h-20 w-full rounded bg-ink/10" /><div className="mt-10 h-12 w-full rounded-full bg-ink/10" /></div>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
