import { Product } from "@/types/product";

export const FEATURED_PRODUCTS: Product[] = [
  {
    id: "prod-1",
    slug: "the-selfmade-beanie",
    title: "The Selfmade Beanie",
    price: 20.00,
    compareAtPrice: 25.00,
    category: "streetwear",
    badge: "PRE-ORDER • 101 LIMIT",
    stockLimit: 101,
    stockRemaining: 14,
    images: {
      primary: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?q=80&w=1000&auto=format&fit=crop",
      secondary: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=1000&auto=format&fit=crop",
      alt: "The Selfmade Beanie in heavyweight ribbed knit"
    },
    sizes: ["One Size"],
    colorways: ["Black / White", "Pink / White", "Chocolate Brown"],
    description: "Crafted from a heavyweight ribbed acrylic blend with embroidered Selfmade typography. Limited to exactly 101 numbered pieces.",
    isDropActive: true
  },
  {
    id: "prod-2",
    slug: "artistry-signature-tee",
    title: "Artistry Signature Heavyweight Tee",
    price: 40.00,
    category: "streetwear",
    badge: "DROP 01 • 101 LIMIT",
    stockLimit: 101,
    stockRemaining: 27,
    images: {
      primary: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1000&auto=format&fit=crop",
      secondary: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1000&auto=format&fit=crop",
      alt: "Artistry Signature Tee in vintage washed black"
    },
    sizes: ["S", "M", "L", "XL"],
    colorways: ["Vintage Washed Black", "Off-White"],
    description: "280GSM custom milled organic cotton. Boxy drop-shoulder cut featuring subtle monochrome chest branding and back drop stamp.",
    isDropActive: true
  },
  {
    id: "prod-3",
    slug: "101-standard-heavyweight-hoodie",
    title: "101 Standard Boxy Hoodie",
    price: 75.00,
    category: "streetwear",
    badge: "COMING SOON",
    stockLimit: 101,
    stockRemaining: 101,
    images: {
      primary: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1000&auto=format&fit=crop",
      secondary: "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?q=80&w=1000&auto=format&fit=crop",
      alt: "101 Standard Boxy Hoodie in jet black fleece"
    },
    sizes: ["S", "M", "L", "XL"],
    colorways: ["Jet Black", "Heather Grey"],
    description: "450GSM French terry cotton. Double-layered hood, kangaroo pocket, ribbed side gussets. Releasing strictly in 101 units.",
    isDropActive: false
  },
  {
    id: "prod-4",
    slug: "overdyed-relaxed-pant",
    title: "Overdyed Relaxed Lounge Pant",
    price: 65.00,
    category: "streetwear",
    badge: "NEXT DROP",
    stockLimit: 101,
    stockRemaining: 101,
    images: {
      primary: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=1000&auto=format&fit=crop",
      secondary: "https://images.unsplash.com/photo-1517445312882-bc9910d016b7?q=80&w=1000&auto=format&fit=crop",
      alt: "Overdyed Relaxed Lounge Pant"
    },
    sizes: ["S", "M", "L", "XL"],
    colorways: ["Vintage Black", "Washed Olive"],
    description: "Heavyweight brushed fleece with custom braided drawstrings and deep welt pockets. Engineered for a relaxed stacked silhouette.",
    isDropActive: false
  }
];
