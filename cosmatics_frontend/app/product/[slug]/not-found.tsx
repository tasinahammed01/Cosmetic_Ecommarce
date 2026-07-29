import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export default function ProductNotFound() {
  return (
    <>
      <Header />
      <main className="grid min-h-[65vh] place-items-center py-20 text-center">
        <Container>
          <p className="eyebrow text-accent">The beauty edit</p>
          <h1 className="mt-4 font-serif text-[clamp(3.5rem,8vw,7rem)] font-medium leading-[.85]">This product has left the shelf</h1>
          <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-muted">The link may be outdated, or this item may no longer be part of the current Tasnuhaa edit.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3"><ButtonLink href="/shop">Explore the shop</ButtonLink><ButtonLink href="/" variant="outline">Return home</ButtonLink></div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
