import type { Metadata } from "next";
import { CheckoutContent } from "@/components/checkout/checkout-content";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";

export const metadata: Metadata = { title: "Checkout | Tasnuhaa", description: "Complete your Tasnuhaa delivery and payment details." };
export default function CheckoutPage() { return <><Header /><main><CheckoutContent /></main><Footer /></>; }
