"use client";

import { ChevronDown, Star } from "lucide-react";
import { availabilityOptions, categoryOptions, priceOptions, typeOptions, type ShopFilters } from "@/lib/shop";

type FilterPanelProps = {
  filters: ShopFilters;
  brands: string[];
  onToggle: (key: "brand" | "type" | "price" | "availability", value: string) => void;
  onCategory: (value?: string) => void;
  onRating: (value?: number) => void;
};

function FilterGroup({ title, children, open = true }: React.PropsWithChildren<{ title: string; open?: boolean }>) {
  return <details open={open} className="group border-b hairline py-5"><summary className="focus-ring flex min-h-11 cursor-pointer list-none items-center justify-between text-xs font-bold uppercase tracking-[.1em]">{title}<ChevronDown className="size-4 transition group-open:rotate-180" /></summary><div className="space-y-3 pb-1 pt-3">{children}</div></details>;
}

function CheckOption({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  return <label className="flex min-h-8 cursor-pointer items-center gap-3 text-sm text-muted transition hover:text-ink"><input type="checkbox" checked={checked} onChange={onChange} className="size-4 accent-[#9b5851]" /><span>{label}</span></label>;
}

export function FilterPanel({ filters, brands, onToggle, onCategory, onRating }: FilterPanelProps) {
  return (
    <div>
      <FilterGroup title="Category">
        {categoryOptions.map(([value, label]) => <CheckOption key={value} label={label} checked={filters.category === value} onChange={() => onCategory(filters.category === value ? undefined : value)} />)}
      </FilterGroup>
      <FilterGroup title="Brand">
        {brands.map((brand) => <CheckOption key={brand} label={brand} checked={filters.brands.includes(brand)} onChange={() => onToggle("brand", brand)} />)}
      </FilterGroup>
      <FilterGroup title="Product type" open={false}>
        {typeOptions.map(([value, label]) => <CheckOption key={value} label={label} checked={filters.types.includes(value)} onChange={() => onToggle("type", value)} />)}
      </FilterGroup>
      <FilterGroup title="Price">
        {priceOptions.map(([value, label]) => <CheckOption key={value} label={label} checked={filters.prices.includes(value)} onChange={() => onToggle("price", value)} />)}
      </FilterGroup>
      <FilterGroup title="Rating" open={false}>
        {[4, 3].map((rating) => <label key={rating} className="flex min-h-8 cursor-pointer items-center gap-3 text-sm text-muted"><input type="radio" name="rating" checked={filters.rating === rating} onChange={() => onRating(filters.rating === rating ? undefined : rating)} className="size-4 accent-[#9b5851]" /><span className="flex items-center gap-1">{rating}<Star className="size-3 fill-champagne text-champagne" /> & above</span></label>)}
      </FilterGroup>
      <FilterGroup title="Availability">
        {availabilityOptions.map(([value, label]) => <CheckOption key={value} label={label} checked={filters.availability.includes(value)} onChange={() => onToggle("availability", value)} />)}
      </FilterGroup>
    </div>
  );
}
