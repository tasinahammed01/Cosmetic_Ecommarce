import { imageAssets } from "@/data/image-assets";
import type { Product } from "@/types/product";

export const featuredProducts: Product[] = [
  { id: "p1", brand: "Rom&nd", name: "Juicy Lasting Tint — Bare Grape", price: 1350, previousPrice: 1550, rating: 4.9, reviews: 128, image: imageAssets.lipColourScene, imageAlt: "Rose-toned liquid lip colours arranged on a soft pink set", secondaryImage: imageAssets.eveningLipCampaign, secondaryImageAlt: "Deep red and pink lip colours in a dramatic studio setting", badge: "Bestseller", detail: "7 shades" },
  { id: "p2", brand: "Beauty of Joseon", name: "Glow Deep Serum Rice + Alpha-Arbutin", price: 1890, rating: 4.8, reviews: 94, image: imageAssets.serumBottles, imageAlt: "Four pastel skincare serum bottles with liquid colour spilling around them", detail: "30 ml" },
  { id: "p3", brand: "Rare Beauty", name: "Soft Pinch Liquid Blush", price: 3450, previousPrice: 3750, rating: 4.9, reviews: 211, image: imageAssets.foundationPackshot, imageAlt: "Rose liquid complexion bottle framed by a glossy pigment splash", badge: "8% off", detail: "Nearly Neutral" },
  { id: "p4", brand: "COSRX", name: "Advanced Snail 92 All In One Cream", price: 2150, rating: 4.7, reviews: 156, image: imageAssets.creamStillLife, imageAlt: "Open white moisturizer jar suspended above a stone surface", detail: "100 g" },
];

export const newProducts: Product[] = [
  { id: "n1", brand: "Anua", name: "Heartleaf 77% Soothing Toner", price: 2250, rating: 4.8, reviews: 72, image: imageAssets.tonerWithAloe, imageAlt: "Amber exfoliating toner bottle beside a fresh aloe leaf", badge: "New", detail: "250 ml" },
  { id: "n2", brand: "NARS", name: "Light Reflecting Foundation", price: 5850, rating: 4.7, reviews: 48, image: imageAssets.complexionCollection, imageAlt: "Curated complexion makeup compacts, foundations and brushes", detail: "30 ml" },
  { id: "n3", brand: "Laneige", name: "Lip Sleeping Mask — Berry", price: 1850, rating: 4.9, reviews: 119, image: imageAssets.creamJarPackshot, imageAlt: "Blush-pink cosmetic cream jar with a polished gold lid", badge: "Just in", detail: "20 g" },
  { id: "n4", brand: "Maison Margiela", name: "Replica Lazy Sunday Morning", price: 8900, rating: 4.8, reviews: 37, image: imageAssets.beautyFlatlay, imageAlt: "Crystal perfume bottle among rose-toned makeup and skincare", detail: "30 ml" },
];
