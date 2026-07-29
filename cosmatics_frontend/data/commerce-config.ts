export const DELIVERY_RATES = { insideDhaka: 80, outsideDhaka: 130 } as const;
export const DELIVERY_ESTIMATES = { insideDhaka: "1–3 working days", outsideDhaka: "3–5 working days" } as const;
export type DeliveryLocation = keyof typeof DELIVERY_RATES;
export const DELIVERY_METHODS = {
  insideDhaka: { label: "Inside Dhaka", price: DELIVERY_RATES.insideDhaka, estimate: DELIVERY_ESTIMATES.insideDhaka },
  outsideDhaka: { label: "Outside Dhaka", price: DELIVERY_RATES.outsideDhaka, estimate: DELIVERY_ESTIMATES.outsideDhaka },
} as const;
