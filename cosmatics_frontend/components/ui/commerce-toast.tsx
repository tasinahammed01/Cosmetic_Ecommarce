"use client";

import { cn } from "@/lib/utils";

export function CommerceToast({ message }: { message: string }) {
  return <div aria-live="polite" aria-atomic="true" className={cn("pointer-events-none fixed bottom-24 left-1/2 z-[80] -translate-x-1/2 rounded-full bg-ink px-5 py-3 text-xs font-semibold text-white shadow-xl transition duration-300", message ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0")}>{message}</div>;
}
