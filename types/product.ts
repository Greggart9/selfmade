export interface Product {
  id: string;
  slug: string;
  title: string;
  price: number; // in GBP £
  compareAtPrice?: number;
  category: "streetwear" | "accessory" | "consulting";
  badge?: string; // e.g. "LIMITED 101" | "PRE-ORDER" | "SOLD OUT"
  stockLimit: number; // usually 101
  stockRemaining: number;
  images: {
    primary: string;
    secondary?: string;
    alt: string;
  };
  sizes: string[];
  colorways: string[];
  description: string;
  isDropActive: boolean;
}

export interface CartItem {
  id: string; // product id + size + colorway
  productId: string;
  title: string;
  price: number;
  image: string;
  size: string;
  colorway: string;
  quantity: number;
}
