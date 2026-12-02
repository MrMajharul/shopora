import type { Product } from "@/types";

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "shp-001",
    slug: "belted-double-wool-trench",
    sku: "SHP-OW-01",
    name: "Belted Double-Faced Wool Trench",
    subtitle: "Relaxed architectural drape in brushed virgin wool",
    description:
      "Cut for an effortless elongated silhouette, this double-faced wool trench features clean welt pockets, tonal horn buttons, and a detachable waist belt.",
    price: 1290,
    currency: "USD",
    category: "outerwear",
    collection: "Atelier Edition I",
    badge: "New In",
    colors: [
      { name: "Camel", hex: "#C49A6C" },
      { name: "Obsidian", hex: "#171717" },
    ],
    sizes: ["XS", "S", "M", "L"],
    images: [
      {
        src: "/images/products/wool-trench-camel.jpg",
        alt: "Belted Double-Faced Wool Trench in Camel",
      },
    ],
    materials: ["90% Virgin Wool", "10% Cashmere"],
    inStock: true,
    featured: true,
  },
  {
    id: "shp-002",
    slug: "sculpted-nappa-jacket",
    sku: "SHP-OW-02",
    name: "Sculpted Nappa Leather Jacket",
    subtitle: "Cropped boxy profile in supple Italian lambskin",
    description:
      "Tailored from full-grain Italian nappa leather with a subtle matte finish, dropped shoulders, and concealed front placket.",
    price: 1850,
    currency: "USD",
    category: "outerwear",
    collection: "Atelier Edition I",
    badge: "Edition",
    colors: [
      { name: "Espresso", hex: "#3A2B24" },
      { name: "Obsidian", hex: "#171717" },
    ],
    sizes: ["XS", "S", "M", "L"],
    images: [
      {
        src: "/images/products/nappa-jacket-espresso.jpg",
        alt: "Sculpted Nappa Leather Jacket in Espresso",
      },
    ],
    materials: ["100% Lambskin Leather", "100% Cupro Lining"],
    inStock: true,
    featured: true,
  },
  {
    id: "shp-003",
    slug: "ribbed-cashmere-turtleneck",
    sku: "SHP-KN-01",
    name: "Brushed Cashmere High-Neck Sweater",
    subtitle: "Fine-gauge knit with extended cuff detailing",
    description:
      "Spun from Grade-A Mongolian cashmere, offering featherlight warmth and an understated boxy drape suited for tonal layering.",
    price: 680,
    currency: "USD",
    category: "knitwear",
    collection: "Essential Knit",
    colors: [
      { name: "Oatmeal", hex: "#D6CBBF" },
      { name: "Charcoal", hex: "#333333" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      {
        src: "/images/products/cashmere-sweater-oatmeal.jpg",
        alt: "Brushed Cashmere High-Neck Sweater in Oatmeal",
      },
    ],
    materials: ["100% Mongolian Cashmere"],
    inStock: true,
    featured: true,
  },
  {
    id: "shp-004",
    slug: "wide-pleated-wool-trousers",
    sku: "SHP-TL-01",
    name: "Wide-Leg Pleated Fluid Trousers",
    subtitle: "High-waisted tailoring with full-length crease",
    description:
      "Engineered from crisp tropical wool with deep double pleats, an extended waistband tab, and fluid movement from hip to hem.",
    price: 540,
    currency: "USD",
    category: "tailoring",
    collection: "Atelier Edition I",
    colors: [
      { name: "Warm Ivory", hex: "#F2EFE9" },
      { name: "Obsidian", hex: "#171717" },
    ],
    sizes: ["XS", "S", "M", "L"],
    images: [
      {
        src: "/images/products/pleated-trousers-ivory.jpg",
        alt: "Wide-Leg Pleated Fluid Trousers in Warm Ivory",
      },
    ],
    materials: ["100% Virgin Wool"],
    inStock: true,
    featured: true,
  },
  {
    id: "shp-005",
    slug: "fluid-viscose-column-dress",
    sku: "SHP-DR-01",
    name: "Fluid Silk-Blend Column Dress",
    subtitle: "Bias-cut drape with subtle mock neck tie",
    description:
      "A refined midi silhouette cut on the bias from luminous silk-viscose crepe that skims the body with quiet precision.",
    price: 890,
    currency: "USD",
    category: "dresses",
    collection: "Resort Forme",
    badge: "Limited",
    colors: [
      { name: "Sage Mist", hex: "#C8CFC0" },
      { name: "Obsidian", hex: "#171717" },
    ],
    sizes: ["XS", "S", "M", "L"],
    images: [
      {
        src: "/images/products/column-dress-sage.jpg",
        alt: "Fluid Silk-Blend Column Dress in Sage Mist",
      },
    ],
    materials: ["62% Viscose", "38% Mulberry Silk"],
    inStock: true,
    featured: false,
  },
  {
    id: "shp-006",
    slug: "structured-calfskin-top-handle",
    sku: "SHP-AC-01",
    name: "Structured Calfskin Top-Handle Bag",
    subtitle: "Architectural fold silhouette with brushed brass lock",
    description:
      "Hand-assembled in Florence from smooth vegetable-tanned calfskin with an unlined suede interior and detachable shoulder strap.",
    price: 1450,
    currency: "USD",
    category: "accessories",
    collection: "Objects",
    badge: "Edition",
    colors: [
      { name: "Cognac", hex: "#9E6B4B" },
      { name: "Obsidian", hex: "#171717" },
    ],
    sizes: ["OS"],
    images: [
      {
        src: "/images/products/calfskin-bag-cognac.jpg",
        alt: "Structured Calfskin Top-Handle Bag in Cognac",
      },
    ],
    materials: ["100% Italian Calfskin", "Brushed Brass Hardware"],
    inStock: true,
    featured: true,
  },
];
