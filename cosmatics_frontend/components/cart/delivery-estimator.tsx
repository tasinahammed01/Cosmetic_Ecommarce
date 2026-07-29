"use client";

import { DELIVERY_ESTIMATES, DELIVERY_RATES, type DeliveryLocation } from "@/data/commerce-config";
import { formatCurrency } from "@/lib/currency";

export function DeliveryEstimator({ value, onChange }: { value: DeliveryLocation; onChange: (value: DeliveryLocation) => void }) {
  return <fieldset className="border-t hairline pt-6"><legend className="text-xs font-bold uppercase tracking-[.12em]">Delivery estimate</legend><div className="mt-4 space-y-2">{(Object.keys(DELIVERY_RATES) as DeliveryLocation[]).map((key) => <label key={key} className="flex min-h-12 cursor-pointer items-center justify-between gap-4 border hairline bg-white px-4 text-sm"><span className="flex items-center gap-3"><input type="radio" name="delivery" checked={value === key} onChange={() => onChange(key)} /><span>{key === "insideDhaka" ? "Inside Dhaka" : "Outside Dhaka"}<small className="block text-[.65rem] text-muted">{DELIVERY_ESTIMATES[key]}</small></span></span><strong>{formatCurrency(DELIVERY_RATES[key])}</strong></label>)}</div></fieldset>;
}
