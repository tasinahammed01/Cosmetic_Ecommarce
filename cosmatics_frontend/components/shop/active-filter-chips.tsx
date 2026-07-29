"use client";

import { X } from "lucide-react";
import { availabilityOptions, categoryOptions, priceOptions, typeOptions, type ShopFilters } from "@/lib/shop";

const labelOf = (value: string) => [...categoryOptions, ...typeOptions, ...priceOptions, ...availabilityOptions].find(([key]) => key === value)?.[1] ?? value;

export function ActiveFilterChips({ filters, onRemove, onClear }: { filters: ShopFilters; onRemove: (key: string, value?: string) => void; onClear: () => void }) {
  const chips = [
    ...(filters.query ? [{ key: "q", value: filters.query, label: `Search: ${filters.query}` }] : []),
    ...(filters.category ? [{ key: "category", value: filters.category, label: labelOf(filters.category) }] : []),
    ...filters.brands.map((value) => ({ key: "brand", value, label: value })),
    ...filters.types.map((value) => ({ key: "type", value, label: labelOf(value) })),
    ...filters.prices.map((value) => ({ key: "price", value, label: labelOf(value) })),
    ...(filters.rating ? [{ key: "rating", value: String(filters.rating), label: `${filters.rating}★ & above` }] : []),
    ...filters.availability.map((value) => ({ key: "availability", value, label: labelOf(value) })),
  ];
  if (!chips.length) return null;
  return <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 sm:flex-wrap" aria-label="Active filters">{chips.map((chip) => <button key={`${chip.key}-${chip.value}`} onClick={() => onRemove(chip.key, chip.value)} aria-label={`Remove ${chip.label} filter`} className="focus-ring flex min-h-9 shrink-0 items-center gap-2 rounded-full bg-surface-soft px-3 text-[.68rem] font-semibold">{chip.label}<X className="size-3" /></button>)}{chips.length > 1 && <button onClick={onClear} className="focus-ring min-h-9 shrink-0 px-2 text-[.68rem] font-bold uppercase tracking-[.08em] text-accent">Clear all</button>}</div>;
}
