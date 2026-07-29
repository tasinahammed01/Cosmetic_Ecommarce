import type { DeliveryLocation } from "@/data/commerce-config";

export type PaymentMethod = "cashOnDelivery" | "onlinePayment";
export type CheckoutFormValues = {
  fullName: string;
  phone: string;
  email: string;
  alternativePhone?: string;
  recipientName: string;
  shippingPhone: string;
  division: string;
  district: string;
  area: string;
  addressLine: string;
  addressLine2?: string;
  postalCode?: string;
  deliveryInstructions?: string;
  deliveryMethod: DeliveryLocation;
  paymentMethod: PaymentMethod;
  termsAccepted: boolean;
  marketingConsent: boolean;
};

export type CartIntegrityIssue = { lineId: string; productName: string; message: string };
