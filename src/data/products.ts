import type { Product, ProductCategory } from "@/types";

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  "Clothing",
  "Accessories",
  "Home & Living",
];

export const PRODUCTS: Product[] = [
  // Clothing (6 items)
  {
    id: "shp-001",
    slug: "architectural-single-breasted-blazer",
    name: "Architectural Single-Breasted Blazer",
    category: "Clothing",
    description:
      "Tailored with relaxed shoulder architecture in breathable wool-linen suiting. Finished with welt flap pockets, tonal horn buttons, and a fluid cupro lining.",
    price: 420,
    originalPrice: 520,
    image:
      "https://images.unsplash.com/photo-1747815065172-a3234582223e?auto=format&fit=crop&w=900&q=80",
    images: [
      "https://images.unsplash.com/photo-1747815065172-a3234582223e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1747817330508-315506ed9487?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1747817330506-21f40b1d4400?auto=format&fit=crop&w=900&q=80",
    ],
    rating: 4.9,
    reviewCount: 48,
    availableSizes: ["XS", "S", "M", "L"],
    availableColors: [
      { name: "Warm Sand", hex: "#D6C4AD" },
      { name: "Obsidian", hex: "#171717" },
    ],
    featured: true,
    inStock: true,
  },
  {
    id: "shp-002",
    slug: "meridian-double-faced-wool-coat",
    name: "Meridian Double-Faced Wool Coat",
    category: "Clothing",
    description:
      "Cut from unlined double-faced virgin wool and cashmere for effortless volume and drape. Features wide notched lapels and deep side pockets.",
    price: 780,
    image:
      "https://images.unsplash.com/photo-1619470149201-63960dec27cf?auto=format&fit=crop&w=900&q=80",
    images: [
      "https://images.unsplash.com/photo-1619470149201-63960dec27cf?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1608234808654-2a8875faa7fd?auto=format&fit=crop&w=900&q=80",
    ],
    rating: 4.9,
    reviewCount: 64,
    availableSizes: ["XS", "S", "M", "L", "XL"],
    availableColors: [
      { name: "Slate Grey", hex: "#6F6E6B" },
      { name: "Camel", hex: "#C49A6C" },
      { name: "Obsidian", hex: "#171717" },
    ],
    featured: true,
    inStock: true,
  },
  {
    id: "shp-003",
    slug: "brushed-cashmere-crewneck-knit",
    name: "Brushed Cashmere Crewneck Knit",
    category: "Clothing",
    description:
      "Spun from traceable Grade-A Mongolian cashmere with subtly dropped shoulders and fine-ribbed trims for year-round tonal layering.",
    price: 340,
    originalPrice: 410,
    image:
      "https://images.unsplash.com/photo-1574201635302-388dd92a4c3f?auto=format&fit=crop&w=900&q=80",
    images: [
      "https://images.unsplash.com/photo-1574201635302-388dd92a4c3f?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1621198059871-0d5f9b449233?auto=format&fit=crop&w=900&q=80",
    ],
    rating: 4.8,
    reviewCount: 39,
    availableSizes: ["XXS", "XS", "S", "M", "L"],
    availableColors: [
      { name: "Heather Ash", hex: "#9E9B95" },
      { name: "Ivory", hex: "#FAF9F6" },
      { name: "Espresso", hex: "#3B2E28" },
    ],
    featured: true,
    inStock: true,
  },
  {
    id: "shp-004",
    slug: "organic-poplin-studio-shirt",
    name: "Organic Poplin Studio Shirt",
    category: "Clothing",
    description:
      "Crisp long-staple organic cotton poplin featuring a concealed button placket, elongated cuffs, and a clean curved hem.",
    price: 195,
    image:
      "https://images.unsplash.com/photo-1713881676551-b16f22ce4719?auto=format&fit=crop&w=900&q=80",
    images: [
      "https://images.unsplash.com/photo-1713881676551-b16f22ce4719?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1748620754982-0b343a1f7784?auto=format&fit=crop&w=900&q=80",
    ],
    rating: 4.7,
    reviewCount: 27,
    availableSizes: ["XS", "S", "M", "L", "XL"],
    availableColors: [
      { name: "Pure Chalk", hex: "#F7F5F0" },
      { name: "Warm Sand", hex: "#D6C4AD" },
    ],
    featured: false,
    inStock: true,
  },
  {
    id: "shp-005",
    slug: "noir-structured-atelier-dress",
    name: "Noir Structured Atelier Dress",
    category: "Clothing",
    description:
      "A sculptural midi silhouette crafted in heavyweight matte crepe with clean vertical seaming and subtle movement at the hem.",
    price: 460,
    image:
      "https://images.unsplash.com/photo-1632070149639-dc23f25b59b2?auto=format&fit=crop&w=900&q=80",
    images: [
      "https://images.unsplash.com/photo-1632070149639-dc23f25b59b2?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1632070149650-58a26806585e?auto=format&fit=crop&w=900&q=80",
    ],
    rating: 4.9,
    reviewCount: 31,
    availableSizes: ["XS", "S", "M", "L"],
    availableColors: [
      { name: "Obsidian", hex: "#171717" },
      { name: "Deep Taupe", hex: "#6B6259" },
    ],
    featured: true,
    inStock: true,
  },
  {
    id: "shp-006",
    slug: "relaxed-monochrome-tailored-suit",
    name: "Relaxed Tailored Wool Jacket",
    category: "Clothing",
    description:
      "Cut from finely milled Italian virgin wool with soft shoulder construction and minimalist single-button closure.",
    price: 510,
    originalPrice: 600,
    image:
      "https://images.unsplash.com/photo-1625064606624-44b6408b5fcd?auto=format&fit=crop&w=900&q=80",
    images: [
      "https://images.unsplash.com/photo-1625064606624-44b6408b5fcd?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1752074210694-d7ad6293cd58?auto=format&fit=crop&w=900&q=80",
    ],
    rating: 4.8,
    reviewCount: 19,
    availableSizes: ["XS", "S", "M", "L"],
    availableColors: [
      { name: "Obsidian", hex: "#171717" },
      { name: "Oatmeal", hex: "#D9D2C5" },
    ],
    featured: false,
    inStock: true,
  },

  // Accessories (4 items)
  {
    id: "shp-007",
    slug: "sculpted-calfskin-atelier-tote",
    name: "Sculpted Calfskin Atelier Tote",
    category: "Accessories",
    description:
      "Hand-crafted in Florence from smooth vegetable-tanned calfskin with a softly folded silhouette, suede lining, and brushed brass clasp.",
    price: 640,
    image:
      "https://images.unsplash.com/photo-1624687943971-e86af76d57de?auto=format&fit=crop&w=900&q=80",
    images: [
      "https://images.unsplash.com/photo-1624687943971-e86af76d57de?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1612902456551-333ac5afa26e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1691480150204-66dd1eb77391?auto=format&fit=crop&w=900&q=80",
    ],
    rating: 5.0,
    reviewCount: 52,
    availableSizes: ["OS"],
    availableColors: [
      { name: "Cognac", hex: "#9E6B4B" },
      { name: "Obsidian", hex: "#171717" },
    ],
    featured: true,
    inStock: true,
  },
  {
    id: "shp-008",
    slug: "minimalist-noir-leather-crossbody",
    name: "Minimalist Noir Leather Crossbody",
    category: "Accessories",
    description:
      "Compact architectural bag constructed from full-grain Italian leather with silver hardware and an adjustable slender shoulder strap.",
    price: 490,
    originalPrice: 580,
    image:
      "https://images.unsplash.com/photo-1614179689702-355944cd0918?auto=format&fit=crop&w=900&q=80",
    images: [
      "https://images.unsplash.com/photo-1614179689702-355944cd0918?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1559563458-527698bf5295?auto=format&fit=crop&w=900&q=80",
    ],
    rating: 4.8,
    reviewCount: 34,
    availableSizes: ["OS"],
    availableColors: [
      { name: "Obsidian", hex: "#171717" },
      { name: "Stone", hex: "#B9B5AE" },
    ],
    featured: true,
    inStock: true,
  },
  {
    id: "shp-009",
    slug: "heritage-gold-dial-timepiece",
    name: "Heritage Gold-Dial Timepiece",
    category: "Accessories",
    description:
      "Slim Swiss-movement dress watch with brushed champagne dial, sapphire crystal glass, and vegetable-tanned leather strap.",
    price: 380,
    image:
      "https://images.unsplash.com/photo-1579172662347-112acaae38b2?auto=format&fit=crop&w=900&q=80",
    images: [
      "https://images.unsplash.com/photo-1579172662347-112acaae38b2?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1525740664269-1bb17f251737?auto=format&fit=crop&w=900&q=80",
    ],
    rating: 4.9,
    reviewCount: 41,
    availableSizes: ["OS"],
    availableColors: [
      { name: "Brushed Gold", hex: "#C49A6C" },
      { name: "Obsidian", hex: "#171717" },
    ],
    featured: false,
    inStock: true,
  },
  {
    id: "shp-010",
    slug: "acetate-solstice-sunglasses",
    name: "Acetate Solstice Sunglasses",
    category: "Accessories",
    description:
      "Hand-beveled Japanese acetate frames paired with UV400 tinted nylon lenses and understated temple rivets.",
    price: 245,
    originalPrice: 290,
    image:
      "https://images.unsplash.com/photo-1668819584056-6b4f13145988?auto=format&fit=crop&w=900&q=80",
    images: [
      "https://images.unsplash.com/photo-1668819584056-6b4f13145988?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1735089396277-dfda761b8dc4?auto=format&fit=crop&w=900&q=80",
    ],
    rating: 4.7,
    reviewCount: 23,
    availableSizes: ["OS"],
    availableColors: [
      { name: "Tortoise", hex: "#6E4B32" },
      { name: "Obsidian", hex: "#171717" },
    ],
    featured: false,
    inStock: true,
  },

  // Home & Living (4 items)
  {
    id: "shp-011",
    slug: "matte-stoneware-amphora-vase",
    name: "Matte Stoneware Amphora Vase",
    category: "Home & Living",
    description:
      "Wheel-thrown raw stoneware vessel finished in a tactile chalk glaze. Designed as a quiet sculptural centerpiece for dried botanicals.",
    price: 135,
    image:
      "https://images.unsplash.com/photo-1643233963072-b38c7ff3e512?auto=format&fit=crop&w=900&q=80",
    images: [
      "https://images.unsplash.com/photo-1643233963072-b38c7ff3e512?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1774364830987-d18b6b063ab7?auto=format&fit=crop&w=900&q=80",
    ],
    rating: 4.9,
    reviewCount: 44,
    availableColors: [
      { name: "Warm Chalk", hex: "#ECE8DF" },
      { name: "Pebble Grey", hex: "#9E9B95" },
    ],
    featured: true,
    inStock: true,
  },
  {
    id: "shp-012",
    slug: "cedar-amber-atelier-candle",
    name: "Cedar & Amber Atelier Candle",
    category: "Home & Living",
    description:
      "Hand-poured botanical soy and beeswax candle infused with Atlas cedarwood, warm amber resin, and bergamot peel in a reusable ceramic vessel.",
    price: 78,
    originalPrice: 95,
    image:
      "https://images.unsplash.com/photo-1759936236914-e8b1ac061030?auto=format&fit=crop&w=900&q=80",
    images: [
      "https://images.unsplash.com/photo-1759936236914-e8b1ac061030?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1776754373100-0689dc7a4997?auto=format&fit=crop&w=900&q=80",
    ],
    rating: 4.8,
    reviewCount: 62,
    availableColors: [
      { name: "Alabaster", hex: "#F5F2EB" },
      { name: "Sandstone", hex: "#D6C4AD" },
    ],
    featured: true,
    inStock: true,
  },
  {
    id: "shp-013",
    slug: "washed-belgian-linen-throw",
    name: "Washed Belgian Linen Throw",
    category: "Home & Living",
    description:
      "Generously proportioned stonewashed Belgian flax linen throw with subtle textured weave and natural selvedge edges.",
    price: 210,
    image:
      "https://images.unsplash.com/photo-1761330439582-c7fd39368cff?auto=format&fit=crop&w=900&q=80",
    images: [
      "https://images.unsplash.com/photo-1761330439582-c7fd39368cff?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1770034590847-584b3e4d9a61?auto=format&fit=crop&w=900&q=80",
    ],
    rating: 4.9,
    reviewCount: 36,
    availableColors: [
      { name: "Natural Flax", hex: "#D8CEBE" },
      { name: "Warm Ivory", hex: "#FAF9F6" },
    ],
    featured: false,
    inStock: true,
  },
  {
    id: "shp-014",
    slug: "organic-flax-bedding-set",
    name: "Organic Flax Linen Bedding Set",
    category: "Home & Living",
    description:
      "Breathable European flax linen duvet cover and pillowcases garment-washed for an effortless matte drape and lasting softness.",
    price: 320,
    originalPrice: 380,
    image:
      "https://images.unsplash.com/photo-1762199904077-1c83cebbd205?auto=format&fit=crop&w=900&q=80",
    images: [
      "https://images.unsplash.com/photo-1762199904077-1c83cebbd205?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1762199904138-d163fe89540a?auto=format&fit=crop&w=900&q=80",
    ],
    rating: 4.9,
    reviewCount: 55,
    availableColors: [
      { name: "Chalk White", hex: "#FAF9F6" },
      { name: "Warm Taupe", hex: "#B9AD9E" },
    ],
    featured: false,
    inStock: true,
  },
];

export const MOCK_PRODUCTS = PRODUCTS;

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter((product) => product.featured);
}

export function getBestSellers(limit = 4): Product[] {
  return [...PRODUCTS]
    .sort((a, b) => b.reviewCount - a.reviewCount || b.rating - a.rating)
    .slice(0, limit);
}

export function getNewArrivals(limit = 4): Product[] {
  const bestSellerIds = new Set(getBestSellers(4).map((item) => item.id));
  const candidates = PRODUCTS.filter((product) => !bestSellerIds.has(product.id));
  return candidates.slice(0, limit);
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function getProductsByCategory(category: ProductCategory): Product[] {
  return PRODUCTS.filter((product) => product.category === category);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = PRODUCTS.filter(
    (candidate) =>
      candidate.id !== product.id && candidate.category === product.category,
  );

  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }

  const existingIds = new Set([product.id, ...sameCategory.map((item) => item.id)]);
  const fallback = PRODUCTS.filter((candidate) => !existingIds.has(candidate.id));

  return [...sameCategory, ...fallback].slice(0, limit);
}
