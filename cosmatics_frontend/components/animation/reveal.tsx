"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function Reveal({ children, className }: React.PropsWithChildren<{ className?: string }>) {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useGSAP(() => {
    if (reduced) return;
    gsap.from(root.current, { y: 36, opacity: 0, duration: .9, ease: "power3.out", scrollTrigger: { trigger: root.current, start: "top 88%", once: true } });
  }, { scope: root, dependencies: [reduced] });
  return <div ref={root} className={className}>{children}</div>;
}
