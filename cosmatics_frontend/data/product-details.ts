import { imageAssets } from "@/data/image-assets";
import { shopProducts } from "@/data/shop-products";
import type { ProductDetail } from "@/types/product";

const categoryLifestyle = {
  makeup: imageAssets.floralMakeupFlatlay,
  "skin-care": imageAssets.skincareBottles,
  "hair-care": imageAssets.hairTreatment,
  fragrance: imageAssets.beautyFlatlay,
  "k-beauty": imageAssets.skincareLineup,
  "tools-brushes": imageAssets.luxuryMakeupFlatlay,
} as const;

const defaults = (product: (typeof shopProducts)[number]): ProductDetail => ({
  ...product,
  shortDescription: `An authentic ${product.brand} essential selected for its elegant texture, dependable performance and place in a considered beauty routine.`,
  description: `${product.name} is part of the Tasnuhaa edit: authentic beauty chosen for everyday pleasure and reliable performance. Its thoughtfully designed format slips easily into an existing routine without making the ritual feel complicated.`,
  stock: product.inStock ? 8 : 0,
  images: [
    { src: product.image, alt: product.imageAlt, contain: !product.secondaryImage },
    { src: categoryLifestyle[product.category], alt: `${product.brand} ${product.name} styled in an editorial beauty setting` },
  ],
  benefits: ["Authentic, carefully sourced product", "Comfortable format for an everyday routine", "Curated for performance and ease of use"],
  ingredients: "Please refer to the ingredient list printed on the product packaging. Formulas can be updated by the manufacturer, so the packaging is the most current source.",
  directions: ["Use on clean skin or as the appropriate step in your beauty routine.", "Start with a small amount and build only as needed.", "Close securely and store away from direct heat and sunlight."],
  concerns: ["Everyday care", "Comfort", "Radiance"],
  skinTypes: ["Suitable use depends on individual preferences and the manufacturer guidance"],
  warnings: ["For external use only.", "Patch test when introducing a new formula.", "Stop use if irritation occurs."],
  storyHeading: "A considered place in your ritual",
  storyCopy: `Tasnuhaa selected this ${product.brand} formula for a beauty wardrobe built around authenticity, thoughtful textures and products you will genuinely reach for.`,
});

export const productDetails: ProductDetail[] = shopProducts.map(defaults).map((product) => {
  if (product.slug === "romand-juicy-lasting-tint") {
    return {
      ...product,
      shortDescription: "A glossy, fruit-toned lip tint that layers sheer colour with a comfortable, glassy finish.",
      description: "Rom&nd Juicy Lasting Tint pairs buildable colour with a luminous finish that settles comfortably on the lips. Bare Grape gives a cool rose-mauve impression that works beautifully alone or over a softly defined lip line.",
      stock: 18,
      sku: "ROM-JLT-BG",
      images: [
        { src: imageAssets.lipColourScene, alt: "Rom&nd Juicy Lasting Tint shades arranged on a soft pink set" },
        { src: imageAssets.eveningLipCampaign, alt: "Glossy red and rose lip colours in an evening beauty campaign" },
        { src: imageAssets.coolToneMakeup, alt: "Cool-toned lip and complexion colour palette styled together" },
      ],
      variants: [
        { id: "bare-grape", name: "Shade", value: "Bare Grape", color: "#9f5f69", image: imageAssets.lipColourScene, stock: 8, sku: "ROM-JLT-BG" },
        { id: "figfig", name: "Shade", value: "Figfig", color: "#a23f50", image: imageAssets.eveningLipCampaign, price: 1390, stock: 6, sku: "ROM-JLT-FF" },
        { id: "nucadamia", name: "Shade", value: "Nucadamia", color: "#a86d5e", image: imageAssets.coolToneMakeup, stock: 0, sku: "ROM-JLT-NC" },
      ],
      benefits: ["Buildable, translucent colour", "Glossy finish without a heavy feel", "Comfortable tint for everyday wear"],
      ingredients: "Full ingredients are printed on the original Rom&nd packaging. Check the package before use, particularly if you have known sensitivities.",
      directions: ["Apply a thin layer from the centre of the lips outward.", "Allow a few seconds to settle, then layer for more colour.", "For a soft gradient, blend the edges before the tint sets."],
      concerns: ["Lip colour", "Gloss", "Comfort"],
      storyHeading: "Colour with a lighter touch",
      storyCopy: "A sheer first layer keeps the result fresh; a second adds the polished, fruit-glaze depth that made this tint a modern makeup staple.",
    };
  }
  if (product.slug === "beauty-of-joseon-glow-deep-serum") {
    return {
      ...product,
      shortDescription: "A lightweight rice-water and alpha-arbutin serum designed to support a visibly more even, luminous look.",
      description: "Glow Deep Serum has a fluid, comfortable texture made for routines focused on hydration and the appearance of uneven tone. It layers neatly beneath moisturizer and sunscreen without asking for an elaborate ritual.",
      stock: 11,
      sku: "BOJ-GDS-30",
      benefits: ["Lightweight hydration", "Supports a visibly luminous appearance", "Layers comfortably in morning or evening routines"],
      directions: ["After cleansing and toner, smooth two to three drops over the face.", "Press in gently until absorbed.", "During daytime, complete the routine with sunscreen."],
      concerns: ["Dullness", "Uneven-looking tone", "Dehydration"],
      skinTypes: ["Normal", "Combination", "Dry"],
      storyHeading: "Quiet radiance, layered daily",
      storyCopy: "The most convincing glow is rarely one dramatic step. This featherlight serum is designed to become a calm, consistent layer in a considered routine.",
    };
  }
  if (product.slug === "beauty-of-joseon-cleansing-balm") {
    return {
      ...product,
      shortDescription: "A sorbet-soft cleansing balm that melts through makeup and daily sunscreen before rinsing clean.",
      stock: 0,
      sku: "BOJ-RCB-100",
      benefits: ["Melts makeup and sunscreen", "Soft balm-to-oil texture", "Comfortable first cleanse"],
      storyHeading: "The pleasure of taking the day off",
      storyCopy: "A slow first cleanse can turn an ordinary evening into a small ritual. This balm is currently out of stock while we await the next authentic shipment.",
    };
  }
  return product;
});
