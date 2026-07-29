"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useGSAP } from "@gsap/react";
import { Container } from "@/components/ui/container";
import { checkoutSchema, type CheckoutSchemaInput, type CheckoutSchemaOutput } from "@/lib/validations/checkout.schema";
import { getCouponDiscount, getDeliveryCharge, getGrandTotal, getItemCount, getProductSavings, getSubtotal, validateCoupon } from "@/lib/cart";
import { productDetails } from "@/data/product-details";
import { useCartHydrated, useWishlistHydrated } from "@/hooks/use-store-hydration";
import { useCommerceStore, type CartLine } from "@/stores/commerce-store";
import { useWishlistStore } from "@/stores/wishlist-store";
import type { CartIntegrityIssue, PaymentMethod } from "@/types/checkout";
import { gsap } from "@/lib/gsap";
import { CheckoutHeader } from "./checkout-header";
import { ContactInformation } from "./contact-information";
import { ShippingAddressForm } from "./shipping-address-form";
import { DeliveryMethod } from "./delivery-method";
import { PaymentMethod as PaymentMethodSection } from "./payment-method";
import { CheckoutConsent } from "./checkout-consent";
import { CheckoutSubmitSection } from "./checkout-submit-section";
import { CheckoutOrderSummary, type CheckoutSummaryValues } from "./checkout-order-summary";
import { CheckoutCoupon } from "./checkout-coupon";
import { CheckoutMobileSummary } from "./checkout-mobile-summary";
import { CheckoutEmptyState } from "./checkout-empty-state";

function getCartIntegrityIssues(lines: CartLine[]): CartIntegrityIssue[] {
  return lines.flatMap((line) => {
    const issues: CartIntegrityIssue[] = [];
    const product = productDetails.find(({ id }) => id === line.productId);
    if (!product) return [{ lineId: line.lineId, productName: line.name, message: "This product is no longer available in the current catalogue." }];
    if (!product.inStock) issues.push({ lineId: line.lineId, productName: line.name, message: "This product is currently sold out." });
    const variant = line.variantId ? product.variants?.find(({ id }) => id === line.variantId) : undefined;
    if (line.variantId && !variant) issues.push({ lineId: line.lineId, productName: line.name, message: "The selected variant is no longer available." });
    if (product.variants?.length && !line.variantId) issues.push({ lineId: line.lineId, productName: line.name, message: "Choose a valid variant from the product page." });
    const stock = variant?.stock ?? product.stock;
    if (!Number.isInteger(line.quantity) || line.quantity < 1) issues.push({ lineId: line.lineId, productName: line.name, message: "Quantity must be at least one." });
    if (line.quantity > stock) issues.push({ lineId: line.lineId, productName: line.name, message: `Only ${stock} are available in the current mock stock.` });
    if (!Number.isFinite(line.price) || line.price < 0) issues.push({ lineId: line.lineId, productName: line.name, message: "The saved price is invalid and must be reviewed." });
    return issues;
  });
}

export function CheckoutContent() {
  const root = useRef<HTMLDivElement>(null);
  const cart = useCommerceStore((state) => state.cart);
  const couponCode = useCommerceStore((state) => state.couponCode);
  const setCouponCode = useCommerceStore((state) => state.setCouponCode);
  const storedDelivery = useCommerceStore((state) => state.deliveryLocation);
  const cartHydrated = useCartHydrated();
  const wishlistHydrated = useWishlistHydrated();
  const wishlistCount = useWishlistStore((state) => state.productIds.length);
  const [validMessage, setValidMessage] = useState("");
  const [showErrorSummary, setShowErrorSummary] = useState(false);
  const methods = useForm<CheckoutSchemaInput, unknown, CheckoutSchemaOutput>({
    resolver: zodResolver(checkoutSchema),
    mode: "onBlur",
    shouldFocusError: true,
    defaultValues: {
      fullName: "", phone: "", email: "", alternativePhone: "", recipientName: "", shippingPhone: "",
      division: "", district: "", area: "", addressLine: "", addressLine2: "", postalCode: "", deliveryInstructions: "",
      deliveryMethod: storedDelivery, paymentMethod: "cashOnDelivery", termsAccepted: false, marketingConsent: false,
    },
  });
  const deliveryMethod = useWatch({ control: methods.control, name: "deliveryMethod" }) ?? storedDelivery;
  const paymentMethod = (useWatch({ control: methods.control, name: "paymentMethod" }) ?? "cashOnDelivery") as PaymentMethod;
  const subtotal = getSubtotal(cart);
  const couponValidation = couponCode ? validateCoupon(couponCode, subtotal) : null;
  const effectiveCoupon = couponValidation?.valid ? couponValidation.code : null;
  const invalidCouponMessage = couponValidation && !couponValidation.valid ? couponValidation.error : undefined;
  const couponDiscount = getCouponDiscount(effectiveCoupon, subtotal);
  const delivery = getDeliveryCharge(deliveryMethod, effectiveCoupon);
  const summaryValues: CheckoutSummaryValues = {
    lines: cart, itemCount: getItemCount(cart), subtotal, savings: getProductSavings(cart),
    couponDiscount, delivery, grandTotal: getGrandTotal(subtotal, couponDiscount, delivery),
  };
  const integrityIssues = useMemo(() => getCartIntegrityIssues(cart), [cart]);
  const coupon = (id: string) => <CheckoutCoupon id={id} subtotal={subtotal} code={couponCode} invalidMessage={invalidCouponMessage} onApply={setCouponCode} onRemove={() => setCouponCode(null)} />;

  useGSAP(() => {
    if (!cartHydrated || !cart.length) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => gsap.from("[data-checkout-section]", { y: 10, autoAlpha: 0, duration: .4, stagger: .055, ease: "power2.out" }));
    return () => media.revert();
  }, { scope: root, dependencies: [cartHydrated] });

  const invalid = () => {
    setValidMessage("");
    setShowErrorSummary(true);
    requestAnimationFrame(() => document.querySelector<HTMLElement>("[aria-invalid='true']")?.focus());
  };
  const valid = () => {
    if (integrityIssues.length) return;
    setShowErrorSummary(false);
    setValidMessage("Checkout details are valid. Server-side order creation and payment processing are not connected yet.");
    requestAnimationFrame(() => document.getElementById("checkout-valid-message")?.focus());
    // Future integration: POST one sanitized payload to /api/orders. The server must reload
    // products, validate variants/stock/prices/coupons, recalculate totals, create the real
    // order, initiate SSLCOMMERZ, then verify payment through IPN and the validation API.
  };

  if (!cartHydrated || !wishlistHydrated) return <Container className="min-h-[65vh] py-12"><div className="h-12 w-72 animate-pulse bg-ink/5" /><div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_.8fr]"><div className="h-[640px] animate-pulse bg-ink/5" /><div className="h-[480px] animate-pulse bg-ink/5" /></div></Container>;
  if (!cart.length) return <CheckoutEmptyState wishlistCount={wishlistCount} />;

  return <div ref={root}><Container><CheckoutHeader /></Container><CheckoutMobileSummary values={summaryValues} coupon={coupon("mobile-checkout-coupon")} /><Container><FormProvider {...methods}><form onSubmit={methods.handleSubmit(valid, invalid)} onChange={() => validMessage && setValidMessage("")} noValidate className="grid gap-12 pb-20 pt-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(340px,.85fr)] lg:gap-16 lg:pt-0">
    <div className="min-w-0 space-y-10">
      {showErrorSummary && Object.keys(methods.formState.errors).length > 0 && <section role="alert" aria-labelledby="checkout-errors-title" className="border border-accent/30 bg-surface-rose/45 px-5 py-4"><h2 id="checkout-errors-title" className="font-serif text-2xl font-semibold">Please review your details</h2><p className="mt-2 text-sm text-muted">Correct the highlighted fields before continuing.</p></section>}
      {integrityIssues.length > 0 && <section role="alert" aria-labelledby="integrity-title" className="border border-accent/30 bg-surface-rose/45 px-5 py-4"><h2 id="integrity-title" className="font-serif text-2xl font-semibold">Your bag needs attention</h2><ul className="mt-3 list-disc space-y-2 pl-5 text-sm">{integrityIssues.map((issue, index) => <li key={`${issue.lineId}-${index}`}><strong>{issue.productName}:</strong> {issue.message}</li>)}</ul><Link href="/cart" className="focus-ring mt-4 inline-flex min-h-11 items-center text-xs font-bold underline underline-offset-4">Return to cart</Link></section>}
      <ContactInformation /><ShippingAddressForm /><DeliveryMethod /><PaymentMethodSection /><CheckoutConsent /><CheckoutSubmitSection paymentMethod={paymentMethod} submitting={methods.formState.isSubmitting} disabled={integrityIssues.length > 0 || Boolean(validMessage)} validMessage={validMessage} />
    </div>
    <aside className="hidden lg:block"><div className="sticky top-36 border-l hairline pl-8"><CheckoutOrderSummary values={summaryValues} coupon={coupon("desktop-checkout-coupon")} /></div></aside>
  </form></FormProvider></Container></div>;
}
