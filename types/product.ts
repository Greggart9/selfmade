export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductTag {
  label: string;
  variant?: "default" | "dark";
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  name?: string; // backwards compatibility
  price: number; // in GBP £
  priceFormatted?: string;
  priceNumber?: number;
  compareAtPrice?: number;
  category: string;
  tags?: ProductTag[];
  badge?: string;
  stockLimit: number;
  stockRemaining: number;
  remaining?: number;
  image?: string;
  hoverImage?: string;
  images: {
    primary: string;
    secondary?: string;
    gallery?: string[];
    alt: string;
  };
  sizes: string[];
  colors?: ProductColor[];
  colorways: string[];
  description: string;
  specification?: string;
  material?: string;
  madeIn?: string;
  careInstructions?: string;
  deliveryReturns?: string;
  isDropActive: boolean;
  isSoldOut?: boolean;
}

export interface CartItem {
  id: string;
  productId: string;
  slug?: string;
  title: string;
  price: number;
  image: string;
  size: string;
  colorway: string;
  quantity: number;
  availableSizes?: string[];
  availableColors?: string[];
  needsConfiguration?: boolean;
}
