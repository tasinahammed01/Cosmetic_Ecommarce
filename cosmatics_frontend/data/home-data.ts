import { Brush, Gem, Heart, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { imageAssets } from "@/data/image-assets";

export const heroSlides = [
  { eyebrow: "Complexion, refined", title: "Soft Focus\nComplexion", description: "A breathable, skin-like veil that smooths without hiding what makes you, you.", detail: "From ৳2,850 · 12 flexible shades", primary: "Shop complexion", secondary: "Find your shade", image: imageAssets.foundationPackshot, imageAlt: "Rose liquid complexion bottle surrounded by a glossy pigment splash", bg: "#eee2d6", ink: "#2b211e", accent: "#9a6154" },
  { eyebrow: "A study in colour", title: "A Flush\nThat Lasts", description: "Weightless pigment melts into skin for a lived-in, luminous flush from morning to midnight.", detail: "New shades · ৳3,450", primary: "Discover blush", secondary: "See the edit", image: imageAssets.blushPackshot, imageAlt: "Lavender blush bottle displayed in a sculptural pigment splash", bg: "#d9aaa5", ink: "#2b1c1c", accent: "#7d413d" },
  { eyebrow: "Calm starts here", title: "Barrier-First\nSkincare", description: "Restorative formulas selected to comfort, replenish and bring sensitive skin back to balance.", detail: "Routine sets from ৳3,900", primary: "Build your ritual", secondary: "Explore skincare", image: imageAssets.serumPackshot, imageAlt: "Skincare tube displayed in a violet serum splash", bg: "#dce0ce", ink: "#24271f", accent: "#667052" },
  { eyebrow: "Fragrance after dark", title: "The Evening\nEdit", description: "Velvet woods, softened florals and skin-warm musks for the hours worth remembering.", detail: "Curated scents from ৳4,500", primary: "Shop fragrance", secondary: "Read the story", image: imageAssets.eveningLipCampaign, imageAlt: "Red and pink lip colours arranged against a dramatic burgundy backdrop", bg: "#4a2026", ink: "#fff8ef", accent: "#c9a36d" },
] as const;

export const benefits = [
  { icon: ShieldCheck, title: "100% authentic", copy: "Sourced with care" },
  { icon: Gem, title: "Secure checkout", copy: "Protected payments" },
  { icon: Truck, title: "Nationwide delivery", copy: "Across Bangladesh" },
  { icon: Heart, title: "Beauty support", copy: "Real, helpful guidance" },
];

export const categories = [
  { title: "Makeup", note: "Modern colour, your way", image: imageAssets.floralMakeupFlatlay, imageAlt: "Makeup brushes and colour cosmetics framed by pink flowers", position: "object-center" },
  { title: "Skin Care", note: "Barrier-minded essentials", image: imageAssets.skincareLineup, imageAlt: "Minimal skincare bottles arranged on white plinths", position: "object-center" },
  { title: "Hair Care", note: "Care from root to ritual", image: imageAssets.editorialWoman, imageAlt: "Woman with dark hair wearing a luminous natural beauty look", position: "object-top" },
  { title: "Fragrance", note: "Find your signature", image: imageAssets.beautyFlatlay, imageAlt: "Crystal perfume bottle among rose-toned beauty products", position: "object-bottom" },
  { title: "K-Beauty", note: "The Seoul shortlist", image: imageAssets.botanicalSerum, imageAlt: "Korean skincare serum bottle surrounded by green leaves", position: "object-center" },
  { title: "Tools & Brushes", note: "The finishing touch", image: imageAssets.luxuryMakeupFlatlay, imageAlt: "Luxury makeup compacts, lipstick and complexion products", position: "object-center" },
];

export const rituals = [
  { number: "01", title: "Glass skin", copy: "Layer hydration for a clear, light-catching finish.", icon: Sparkles },
  { number: "02", title: "Everyday glow", copy: "Skin tints and warm colour for five-minute polish.", icon: Gem },
  { number: "03", title: "Lip care", copy: "Condition, soften and finish with a hint of tint.", icon: Heart },
  { number: "04", title: "Fragrance layering", copy: "Build a scent that feels entirely your own.", icon: Brush },
];

export const testimonials = [
  { name: "Nabila Rahman", location: "Dhanmondi, Dhaka", quote: "The packaging felt considered, delivery was quick, and the serum was sealed and verifiably authentic.", product: "Beauty of Joseon Glow Serum" },
  { name: "Sadia Karim", location: "Chattogram", quote: "I finally found a beauty store that curates instead of overwhelming. The shade guidance was genuinely useful.", product: "Rom&nd Juicy Lasting Tint" },
  { name: "Mehnaz Chowdhury", location: "Sylhet", quote: "Everything from the product selection to the unboxing feels polished, while customer care stays warm and human.", product: "Laneige Lip Sleeping Mask" },
];
