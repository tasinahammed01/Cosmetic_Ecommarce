export const CHECKOUT_CONFIG = {
  onlinePaymentEnabled: false,
  insideDhakaDistricts: ["Dhaka"],
  maxDeliveryInstructionsLength: 300,
} as const;

export const PAYMENT_METHODS = {
  cashOnDelivery: { label: "Cash on Delivery", description: "Pay when your Tasnuhaa parcel arrives." },
  onlinePayment: { label: "Online Payment through SSLCOMMERZ", description: "bKash, Nagad, Rocket, Visa, Mastercard and local bank cards." },
} as const;
