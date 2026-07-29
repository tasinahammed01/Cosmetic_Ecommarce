import { z } from "zod";
import { CHECKOUT_CONFIG } from "@/data/checkout-config";
import { getDistrict, getDivision } from "@/data/bangladesh-locations";

export function normalizeBangladeshPhone(value: string) {
  const digits = value.replace(/\D/g, "");
  if (/^01[3-9]\d{8}$/.test(digits)) return `+88${digits}`;
  if (/^8801[3-9]\d{8}$/.test(digits)) return `+${digits}`;
  return null;
}

const phone = (requiredMessage: string) => z.string().trim().min(1, requiredMessage).refine((value) => Boolean(normalizeBangladeshPhone(value)), "Enter a valid Bangladesh mobile number, for example 01712345678.").transform((value) => normalizeBangladeshPhone(value)!);
const optionalPhone = z.string().trim().refine((value) => !value || Boolean(normalizeBangladeshPhone(value)), "Enter a valid Bangladesh mobile number.").transform((value) => value ? normalizeBangladeshPhone(value)! : undefined);

export const checkoutSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name.").max(80, "Name must be 80 characters or fewer."),
  phone: phone("Enter your phone number."),
  email: z.email("Enter a valid email address."),
  alternativePhone: optionalPhone.optional(),
  recipientName: z.string().trim().min(2, "Enter the recipient's name.").max(80),
  shippingPhone: phone("Enter the recipient's phone number."),
  division: z.string().min(1, "Choose a division."),
  district: z.string().min(1, "Choose a district."),
  area: z.string().min(1, "Choose an area or upazila."),
  addressLine: z.string().trim().min(8, "Enter a complete delivery address.").max(180),
  addressLine2: z.string().trim().max(120).optional(),
  postalCode: z.string().trim().regex(/^\d{4}$/, "Postal code must contain four digits.").or(z.literal("")).optional(),
  deliveryInstructions: z.string().trim().max(CHECKOUT_CONFIG.maxDeliveryInstructionsLength, `Instructions must be ${CHECKOUT_CONFIG.maxDeliveryInstructionsLength} characters or fewer.`).optional(),
  deliveryMethod: z.enum(["insideDhaka", "outsideDhaka"]),
  paymentMethod: z.enum(["cashOnDelivery", "onlinePayment"]),
  termsAccepted: z.boolean().refine((value) => value, "You must agree to the terms before continuing."),
  marketingConsent: z.boolean(),
}).superRefine((values, context) => {
  const division = getDivision(values.division);
  if (division && !division.districts.some(({ name }) => name === values.district)) context.addIssue({ code: "custom", path: ["district"], message: "Choose a district from the selected division." });
  const district = getDistrict(values.division, values.district);
  if (district && !district.areas.includes(values.area)) context.addIssue({ code: "custom", path: ["area"], message: "Choose an area from the selected district." });
  const expectedDelivery = CHECKOUT_CONFIG.insideDhakaDistricts.includes(values.district as "Dhaka") ? "insideDhaka" : "outsideDhaka";
  if (values.deliveryMethod !== expectedDelivery) context.addIssue({ code: "custom", path: ["deliveryMethod"], message: `Select ${expectedDelivery === "insideDhaka" ? "Inside Dhaka" : "Outside Dhaka"} delivery for this district.` });
  if (values.paymentMethod === "onlinePayment" && !CHECKOUT_CONFIG.onlinePaymentEnabled) context.addIssue({ code: "custom", path: ["paymentMethod"], message: "Online payment is not connected yet. Choose Cash on Delivery." });
});

export type CheckoutSchemaInput = z.input<typeof checkoutSchema>;
export type CheckoutSchemaOutput = z.output<typeof checkoutSchema>;
