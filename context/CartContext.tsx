"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { CartItem, Product } from "@/types/product";
import { FEATURED_PRODUCTS } from "@/lib/data/products";

interface CartContextType {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addItem: (
    product: Product,
    size?: string,
    colorway?: string,
    quantity?: number,
    fromCard?: boolean
  ) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  updateItemOptions: (id: string, newSize: string, newColor?: string) => void;
  clearCart: () => void;
  totalCount: number;
  subtotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Load from local storage and auto-enrich with catalogue sizes and colors
  useEffect(() => {
    setMounted(true);
    try {
      const saved = localStorage.getItem("selfmade_cart");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const enriched = parsed.map((item) => {
            const prod = FEATURED_PRODUCTS.find(
              (p) =>
                p.id === item.productId ||
                p.slug === item.slug ||
                p.id === item.id ||
                item.id.startsWith(p.id) ||
                item.title?.toLowerCase() === p.title?.toLowerCase() ||
                item.title?.toLowerCase() === p.name?.toLowerCase()
            );

            const sizes =
              item.availableSizes && item.availableSizes.length > 0
                ? item.availableSizes
                : prod?.sizes && prod.sizes.length > 0
                ? prod.sizes
                : ["S", "M", "L", "XL"];

            const colors =
              item.availableColors && item.availableColors.length > 0
                ? item.availableColors
                : prod?.colors && prod.colors.length > 0
                ? prod.colors.map((c) => c.name)
                : prod?.colorways && prod.colorways.length > 0
                ? prod.colorways
                : ["Standard"];

            return {
              ...item,
              productId: item.productId || prod?.id || item.id.split("-")[0],
              slug: item.slug || prod?.slug || item.productId,
              availableSizes: sizes,
              availableColors: colors,
              size: item.size || sizes[0],
              colorway: item.colorway || colors[0],
            };
          });
          setItems(enriched);
        } else {
          setItems([]);
        }
      }
    } catch {
      setItems([]);
    }
  }, []);

  // Save to local storage
  useEffect(() => {
    if (!mounted) return;
    try {
      localStorage.setItem(
        "selfmade_cart",
        JSON.stringify(Array.isArray(items) ? items : [])
      );
    } catch {
      // ignore
    }
  }, [items, mounted]);

  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);
  const toggleCart = () => setIsOpen((prev) => !prev);

  const addItem = (
    product: Product,
    size?: string,
    colorway?: string,
    quantity: number = 1,
    fromCard: boolean = false
  ) => {
    const availableSizes =
      product.sizes && product.sizes.length > 0 ? product.sizes : ["One Size"];
    const availableColors =
      product.colors && product.colors.length > 0
        ? product.colors.map((c) => c.name)
        : product.colorways && product.colorways.length > 0
        ? product.colorways
        : ["Standard"];

    const selectedSize = size || availableSizes[0];
    const selectedColor = colorway || availableColors[0];

    const itemId = `${product.id}-${selectedSize}-${selectedColor}`;
    const primaryImg =
      product.image || product.images?.primary || "/assets/asset6.jpg";
    const itemTitle = product.name || product.title;
    const itemPrice =
      typeof product.priceNumber === "number" ? product.priceNumber : product.price;

    setItems((prev) => {
      const current = Array.isArray(prev) ? prev : [];
      const existing = current.find((item) => item.id === itemId);
      if (existing) {
        return current.map((item) =>
          item.id === itemId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...current,
        {
          id: itemId,
          productId: product.id,
          slug: product.slug,
          title: itemTitle,
          price: itemPrice,
          image: primaryImg,
          size: selectedSize,
          colorway: selectedColor,
          quantity: quantity,
          availableSizes: availableSizes,
          availableColors: availableColors,
          needsConfiguration: fromCard && availableSizes.length > 1,
        },
      ];
    });

    setIsOpen(true);
  };

  const removeItem = (id: string) => {
    setItems((prev) =>
      Array.isArray(prev) ? prev.filter((item) => item.id !== id) : []
    );
  };

  const updateQuantity = (id: string, delta: number) => {
    setItems((prev) => {
      const current = Array.isArray(prev) ? prev : [];
      return current
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  const updateItemOptions = (id: string, newSize: string, newColor?: string) => {
    setItems((prev) => {
      const current = Array.isArray(prev) ? prev : [];
      const item = current.find((i) => i.id === id);
      if (!item) return current;

      const targetSize = newSize || item.size;
      const targetColor = newColor || item.colorway;
      const baseProductId = item.productId || item.id.split("-")[0];
      const newId = `${baseProductId}-${targetSize}-${targetColor}`;

      // Check if another item with that target size/color combination already exists
      const existingWithNewOptions = current.find(
        (i) => i.id === newId && i.id !== id
      );

      if (existingWithNewOptions) {
        return current
          .filter((i) => i.id !== id)
          .map((i) =>
            i.id === newId
              ? {
                  ...i,
                  quantity: i.quantity + item.quantity,
                  needsConfiguration: false,
                }
              : i
          );
      }

      return current.map((i) =>
        i.id === id
          ? {
              ...i,
              id: newId,
              size: targetSize,
              colorway: targetColor,
              needsConfiguration: false,
            }
          : i
      );
    });
  };

  const clearCart = () => {
    setItems([]);
  };

  const safeItems = Array.isArray(items) ? items : [];
  const totalCount = safeItems.reduce(
    (sum, item) => sum + (item.quantity || 1),
    0
  );
  const subtotal = safeItems.reduce(
    (sum, item) => sum + (item.price || 0) * (item.quantity || 1),
    0
  );

  return (
    <CartContext.Provider
      value={{
        items: safeItems,
        isOpen,
        openCart,
        closeCart,
        toggleCart,
        addItem,
        removeItem,
        updateQuantity,
        updateItemOptions,
        clearCart,
        totalCount,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
