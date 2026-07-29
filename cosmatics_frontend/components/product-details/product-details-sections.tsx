"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { ProductDetail } from "@/types/product";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

export function ProductDetailsSections({ product }: { product: ProductDetail }) {
  const [open, setOpen] = useState("description");
  const sections = [
    { id: "description", title: "Description", content: <p>{product.description}</p> },
    { id: "benefits", title: "Benefits", content: <ul className="space-y-2">{product.benefits.map((item) => <li key={item}>— {item}</li>)}</ul> },
    { id: "ingredients", title: "Ingredients", content: <p>{product.ingredients}</p> },
    { id: "how-to-use", title: "How to use", content: <ol className="space-y-2">{product.directions.map((item, index) => <li key={item}>{index + 1}. {item}</li>)}</ol> },
    { id: "who-for", title: "Who it is for", content: <div><p>{product.concerns?.join(" · ")}</p>{product.skinTypes && <p className="mt-3 text-muted">Skin types: {product.skinTypes.join(", ")}</p>}</div> },
    { id: "shipping", title: "Shipping and returns", content: <p>Estimated delivery is approximately 1–3 working days inside Dhaka and 3–5 working days outside Dhaka. Contact customer care promptly if you need help with an unopened item or a delivery concern; final eligibility depends on the store policy applicable at purchase.</p> },
  ];
  return (
    <section className="border-y hairline bg-surface py-20 sm:py-24" aria-labelledby="product-details-title">
      <Container className="grid gap-10 lg:grid-cols-[.55fr_1.45fr] lg:gap-20">
        <div><p className="eyebrow text-accent">Know the formula</p><h2 id="product-details-title" className="mt-4 font-serif text-5xl font-medium leading-[.9]">Product details</h2><p className="mt-5 max-w-sm text-sm leading-7 text-muted">Everything useful, presented clearly—without turning your beauty ritual into homework.</p></div>
        <div className="border-t hairline">
          {sections.map((section) => {
            const expanded = open === section.id;
            return <div key={section.id} className="border-b hairline">
              <h3><button id={`trigger-${section.id}`} onClick={() => setOpen(expanded ? "" : section.id)} aria-expanded={expanded} aria-controls={`panel-${section.id}`} className="focus-ring flex min-h-16 w-full items-center justify-between py-4 text-left text-sm font-bold uppercase tracking-[.08em]">{section.title}<ChevronDown aria-hidden className={cn("size-4 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none", expanded && "rotate-180")} /></button></h3>
              <div id={`panel-${section.id}`} role="region" aria-labelledby={`trigger-${section.id}`} className={cn("grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none", expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                <div className="overflow-hidden"><div className={cn("max-w-2xl pb-6 text-sm leading-7 text-muted transition-transform duration-500 motion-reduce:transition-none", expanded ? "translate-y-0" : "-translate-y-1.5")}>{section.content}</div></div>
              </div>
            </div>;
          })}
        </div>
      </Container>
    </section>
  );
}
