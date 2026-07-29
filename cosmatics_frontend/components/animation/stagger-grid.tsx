"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

export function StaggerGrid({ children, className }: React.PropsWithChildren<{ className?: string }>) {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useGSAP(() => {
    if (reduced) return;
    gsap.from("[data-stagger]", { y: 28, opacity: 0, duration: .75, stagger: .09, ease: "power3.out", scrollTrigger: { trigger: root.current, start: "top 86%", once: true } });
  }, { scope: root, dependencies: [reduced] });
  return <div ref={root} className={cn(className)}>{children}</div>;
}
