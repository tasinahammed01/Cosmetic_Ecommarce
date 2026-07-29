"use client";

import { Minus, Plus } from "lucide-react";

export function CartQuantitySelector({ name, quantity, stock, onDecrease, onIncrease, onChange }: { name: string; quantity: number; stock: number; onDecrease: () => void; onIncrease: () => void; onChange: (value: number) => void }) {
  return <div><div className="flex h-11 w-fit items-center rounded-full border hairline">
    <button type="button" onClick={onDecrease} disabled={quantity <= 1} aria-label={`Decrease quantity of ${name}`} className="focus-ring grid size-11 place-items-center disabled:opacity-30"><Minus className="size-3.5" /></button>
    <label className="sr-only" htmlFor={`quantity-${name.replace(/\W/g, "-")}`}>Quantity of {name}</label>
    <input id={`quantity-${name.replace(/\W/g, "-")}`} inputMode="numeric" value={quantity} onChange={(event) => onChange(Number(event.target.value))} className="w-9 bg-transparent text-center text-sm font-bold outline-none" />
    <button type="button" onClick={onIncrease} disabled={quantity >= stock} aria-label={`Increase quantity of ${name}`} className="focus-ring grid size-11 place-items-center disabled:opacity-30"><Plus className="size-3.5" /></button>
  </div>{quantity >= stock && <p className="mt-2 text-[.65rem] text-accent-dark">Maximum available quantity reached.</p>}</div>;
}
