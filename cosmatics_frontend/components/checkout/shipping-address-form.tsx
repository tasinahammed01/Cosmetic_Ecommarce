"use client";

import { useFormContext, useWatch } from "react-hook-form";
import { BANGLADESH_LOCATIONS, getDistrict, getDivision } from "@/data/bangladesh-locations";
import { CHECKOUT_CONFIG } from "@/data/checkout-config";
import type { CheckoutSchemaInput } from "@/lib/validations/checkout.schema";
import { useCommerceStore } from "@/stores/commerce-store";

const fieldClass = "focus-ring mt-2 min-h-12 w-full scroll-mt-28 border hairline bg-white px-4 text-base outline-none focus:border-accent";

function ErrorText({ name }: { name: keyof CheckoutSchemaInput }) {
  const { formState: { errors } } = useFormContext<CheckoutSchemaInput>();
  const message = errors[name]?.message;
  return message ? <span id={`${name}-error`} role="alert" className="mt-1.5 block text-xs text-accent-dark">{String(message)}</span> : null;
}

export function ShippingAddressForm() {
  const { register, setValue, getValues, control, formState: { errors } } = useFormContext<CheckoutSchemaInput>();
  const division = useWatch({ control, name: "division" });
  const district = useWatch({ control, name: "district" });
  const districts = getDivision(division)?.districts ?? [];
  const areas = getDistrict(division, district)?.areas ?? [];
  const divisionField = register("division");
  const districtField = register("district");
  const setStoredLocation = useCommerceStore((state) => state.setDeliveryLocation);
  return <section aria-labelledby="shipping-heading" data-checkout-section className="border-t hairline pt-8"><div className="mb-6 flex flex-wrap items-end justify-between gap-3"><div><p className="eyebrow text-accent">02</p><h2 id="shipping-heading" className="mt-2 font-serif text-3xl font-semibold">Shipping address</h2></div><button type="button" onClick={() => { setValue("recipientName", getValues("fullName"), { shouldValidate: true }); setValue("shippingPhone", getValues("phone"), { shouldValidate: true }); }} className="focus-ring min-h-11 text-xs underline underline-offset-4">Use contact details</button></div>
    <div className="grid gap-5 sm:grid-cols-2">
      <label className="block"><span className="text-xs font-bold">Recipient name *</span><input {...register("recipientName")} autoComplete="name" aria-invalid={Boolean(errors.recipientName)} aria-describedby={errors.recipientName ? "recipientName-error" : undefined} className={fieldClass} /><ErrorText name="recipientName" /></label>
      <label className="block"><span className="text-xs font-bold">Recipient phone *</span><input {...register("shippingPhone")} type="tel" inputMode="tel" autoComplete="tel" aria-invalid={Boolean(errors.shippingPhone)} aria-describedby={errors.shippingPhone ? "shippingPhone-error" : undefined} className={fieldClass} /><ErrorText name="shippingPhone" /></label>
      <label className="block"><span className="text-xs font-bold">Division *</span><select {...divisionField} onChange={(event) => { divisionField.onChange(event); setValue("district", ""); setValue("area", ""); }} aria-invalid={Boolean(errors.division)} aria-describedby={errors.division ? "division-error" : undefined} className={fieldClass}><option value="">Choose division</option>{BANGLADESH_LOCATIONS.map(({ name }) => <option key={name}>{name}</option>)}</select><ErrorText name="division" /></label>
      <label className="block"><span className="text-xs font-bold">District *</span><select {...districtField} disabled={!division} onChange={(event) => { const location = CHECKOUT_CONFIG.insideDhakaDistricts.includes(event.target.value as "Dhaka") ? "insideDhaka" : "outsideDhaka"; districtField.onChange(event); setValue("area", ""); setValue("deliveryMethod", location, { shouldValidate: true }); setStoredLocation(location); }} aria-invalid={Boolean(errors.district)} aria-describedby={errors.district ? "district-error" : undefined} className={fieldClass}><option value="">Choose district</option>{districts.map(({ name }) => <option key={name}>{name}</option>)}</select><ErrorText name="district" /></label>
      <label className="block sm:col-span-2"><span className="text-xs font-bold">Area / Upazila / Thana *</span><select {...register("area")} disabled={!district} aria-invalid={Boolean(errors.area)} aria-describedby={errors.area ? "area-error area-help" : "area-help"} className={fieldClass}><option value="">Choose area</option>{areas.map((area) => <option key={area}>{area}</option>)}</select><span id="area-help" className="mt-1.5 block text-[.68rem] text-muted">Current area coverage is limited and will be expanded from an authoritative source.</span><ErrorText name="area" /></label>
      <label className="block sm:col-span-2"><span className="text-xs font-bold">Address line *</span><input {...register("addressLine")} autoComplete="address-line1" aria-invalid={Boolean(errors.addressLine)} aria-describedby={errors.addressLine ? "addressLine-error" : undefined} className={fieldClass} /><ErrorText name="addressLine" /></label>
      <label className="block"><span className="text-xs font-bold">Apartment, floor or landmark</span><input {...register("addressLine2")} autoComplete="address-line2" className={fieldClass} /></label>
      <label className="block"><span className="text-xs font-bold">Postal code</span><input {...register("postalCode")} inputMode="numeric" autoComplete="postal-code" aria-invalid={Boolean(errors.postalCode)} aria-describedby={errors.postalCode ? "postalCode-error" : undefined} className={fieldClass} /><ErrorText name="postalCode" /></label>
      <label className="block sm:col-span-2"><span className="text-xs font-bold">Delivery instructions</span><textarea {...register("deliveryInstructions")} rows={3} aria-invalid={Boolean(errors.deliveryInstructions)} aria-describedby={errors.deliveryInstructions ? "deliveryInstructions-error" : undefined} className="focus-ring mt-2 w-full resize-y border hairline bg-white px-4 py-3 text-base outline-none focus:border-accent" /><ErrorText name="deliveryInstructions" /></label>
    </div>
  </section>;
}
