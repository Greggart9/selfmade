"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  X,
  Trash2,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  Maximize2,
  ArrowUpRight,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { FEATURED_PRODUCTS } from "@/lib/data/products";
import { CartItem } from "@/types/product";
import { LiquidCarveButton } from "@/components/ui/LiquidCarveButton";

const COLOR_HEX_MAP: Record<string, string> = {
  charcoal: "#2B2B30",
  camel: "#B08D63",
  oxblood: "#5A1A14",
  stone: "#C9BFAE",
  black: "#0F0F12",
  "jet black": "#111111",
  "vintage black": "#1C1C1E",
  "washed black": "#222222",
  olive: "#4B5238",
  "vintage olive": "#464A38",
  "washed olive": "#4C513F",
  oatmeal: "#D6CFC7",
  navy: "#1B2332",
  "heather grey": "#A8A8A8",
  "chalk white": "#F3F1EC",
  "off-white": "#F3F1EC",
  white: "#FFFFFF",
  "black / white": "#111111",
  "pink / white": "#E8638A",
  "chocolate brown": "#442D25",
  "matte black": "#111111",
  "cognac tan": "#8C4A26",
  "oxidized silver": "#B8B8B8",
};

export function CartDrawer() {
  const router = useRouter();
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    updateItemOptions,
    subtotal,
    totalCount,
  } = useCart();

  const [validationError, setValidationError] = useState<string | null>(null);

  if (!isOpen) return null;

  // Resolve sizes, colors, and hex values for any item dynamically
  const getOptions = (item: CartItem) => {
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

    const getColorHex = (name: string) => {
      const match = prod?.colors?.find(
        (c) => c.name.toLowerCase() === name.toLowerCase()
      );
      if (match?.hex) return match.hex;
      return COLOR_HEX_MAP[name.toLowerCase()] || "#222222";
    };

    return {
      sizes,
      colors,
      getColorHex,
      slug: item.slug || prod?.slug || item.productId,
    };
  };

  const handleCheckout = () => {
    const unconfirmed = items.find((i) => i.needsConfiguration);
    if (unconfirmed) {
      setValidationError(
        `Please confirm size for "${unconfirmed.title}" before checkout.`
      );
      return;
    }
    setValidationError(null);
    alert(
      `Proceeding to encrypted Checkout for £${subtotal.toFixed(
        2
      )}. Integrated with Stripe, Apple Pay, & Google Pay.`
    );
  };

  const handleExpandToFullPage = () => {
    closeCart();
    router.push("/cart");
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={closeCart}
      />

      {/* Floating Inset Panel (Padded at top, bottom, and right, rounded corners) */}
      <div className="fixed inset-y-0 right-0 z-50 flex items-center p-2.5 sm:p-4 pointer-events-none">
        <div className="w-[calc(100vw-1.25rem)] sm:w-[440px] max-w-md h-[calc(100vh-1.25rem)] sm:h-[calc(100vh-2rem)] bg-white text-neutral-900 flex flex-col shadow-2xl rounded-2xl border border-neutral-200/90 overflow-hidden pointer-events-auto">
          {/* Header */}
          <div className="flex items-center justify-between p-4 sm:p-5 border-b border-neutral-200 bg-neutral-50/70">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="h-5 w-5 text-neutral-900 stroke-[1.75]" />
              <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-900">
                Your Bag ({totalCount})
              </h2>
            </div>

            <div className="flex items-center gap-1.5">
              {/* Expand to Full Page Button */}
              <button
                type="button"
                onClick={handleExpandToFullPage}
                className="p-1.5 rounded-lg text-neutral-500 hover:text-neutral-950 hover:bg-neutral-200/60 transition-colors cursor-pointer"
                title="Expand to Full Page"
                aria-label="Expand to full page"
              >
                <Maximize2 className="h-4 w-4" />
              </button>

              {/* Close Button */}
              <button
                type="button"
                onClick={closeCart}
                className="p-1.5 rounded-lg text-neutral-500 hover:text-neutral-950 hover:bg-neutral-200/60 transition-colors cursor-pointer"
                aria-label="Close cart"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Scarcity Banner in Cart */}
          <div className="bg-[var(--color-brand-primary)]/5 px-4 sm:px-5 py-2.5 border-b border-[var(--color-brand-primary)]/10 text-[11px] text-[var(--color-brand-primary)] flex items-center justify-between font-mono font-medium">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-brand-primary)] animate-pulse" />
              101 Allocation Reserved (10:00)
            </span>
            <span className="font-bold">Strict 101 Cap</span>
          </div>

          {/* Validation Notice if size selection required */}
          {validationError && (
            <div className="bg-amber-50 border-b border-amber-200 px-4 py-2.5 flex items-center gap-2 text-xs text-amber-800">
              <AlertCircle className="w-4 h-4 shrink-0 text-amber-600" />
              <span>{validationError}</span>
            </div>
          )}

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center text-neutral-400 space-y-3.5 py-16">
                <div className="w-14 h-14 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-400">
                  <ShoppingBag className="h-6 w-6 stroke-[1.5]" />
                </div>
                <p className="text-sm font-semibold text-neutral-900">
                  Your bag is currently empty.
                </p>
                <p className="text-xs text-neutral-500 max-w-xs leading-relaxed">
                  All Selfmade drops are strictly limited to 101 numbered pieces worldwide.
                  Secure your allocation before the archive closes.
                </p>
                <LiquidCarveButton
                  href="/shop"
                  onClick={closeCart}
                  className="mt-4 px-6 py-2.5 bg-neutral-950 text-white text-xs font-semibold uppercase tracking-wider rounded-full shadow-sm"
                  hoverClassName="bg-[var(--color-brand-primary)] text-white"
                >
                  <span>Browse Drops</span>
                </LiquidCarveButton>
              </div>
            ) : (
              items.map((item) => {
                const { sizes, colors, getColorHex, slug } = getOptions(item);
                const currentSize = item.size || sizes[0];
                const currentColor = item.colorway || colors[0];

                return (
                  <div
                    key={item.id}
                    className="flex gap-3.5 pb-4 border-b border-neutral-100 last:border-0"
                  >
                    <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-neutral-100 border border-neutral-200">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover object-center"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start text-xs font-semibold text-neutral-900 gap-2">
                          <h3 className="uppercase tracking-tight line-clamp-1">
                            {item.title}
                          </h3>
                          <p className="font-mono text-sm whitespace-nowrap">
                            £{(item.price * item.quantity).toFixed(2)}
                          </p>
                        </div>

                        {/* COMPACT CIRCLE CONTROLS (SIZE & COLOR) */}
                        <div className="mt-2 space-y-1.5 text-xs">
                          {/* Size Selection Circles */}
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-mono uppercase text-neutral-400 shrink-0">
                              Size:
                            </span>
                            <div className="flex items-center gap-1.5">
                              {sizes.map((sz) => {
                                const isSelected = currentSize === sz;
                                return (
                                  <button
                                    key={sz}
                                    type="button"
                                    onClick={() => {
                                      updateItemOptions(
                                        item.id,
                                        sz,
                                        item.colorway
                                      );
                                      setValidationError(null);
                                    }}
                                    title={`Size ${sz}`}
                                    aria-label={`Select size ${sz}`}
                                    className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold transition-all cursor-pointer ${
                                      isSelected
                                        ? "bg-neutral-950 text-white shadow-sm ring-1 ring-neutral-950"
                                        : "bg-neutral-100 hover:bg-neutral-200 text-neutral-700 border border-neutral-300"
                                    }`}
                                  >
                                    {sz}
                                  </button>
                                );
                              })}
                            </div>

                            {slug && (
                              <Link
                                href={`/product/${slug}`}
                                onClick={closeCart}
                                className="text-[10px] font-mono text-neutral-400 hover:text-neutral-950 underline ml-auto transition-colors"
                              >
                                Details ↗
                              </Link>
                            )}
                          </div>

                          {/* Color Swatch Circles */}
                          {colors.length > 1 && (
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] font-mono uppercase text-neutral-400 shrink-0">
                                Color:
                              </span>
                              <div className="flex items-center gap-1.5">
                                {colors.map((col) => {
                                  const isSelected = currentColor === col;
                                  const hex = getColorHex(col);
                                  return (
                                    <button
                                      key={col}
                                      type="button"
                                      onClick={() => {
                                        updateItemOptions(
                                          item.id,
                                          item.size,
                                          col
                                        );
                                        setValidationError(null);
                                      }}
                                      title={col}
                                      aria-label={`Select color ${col}`}
                                      className={`w-4 h-4 rounded-full border transition-all cursor-pointer ${
                                        isSelected
                                          ? "ring-2 ring-neutral-950 ring-offset-1 scale-110 border-black/20"
                                          : "border-black/15 hover:scale-105 opacity-80 hover:opacity-100"
                                      }`}
                                      style={{ backgroundColor: hex }}
                                    />
                                  );
                                })}
                              </div>
                              {/* Displayed Selected Color Name in front of circles */}
                              <span className="text-[11px] font-medium text-neutral-800 ml-1 truncate">
                                {currentColor}
                              </span>
                            </div>
                          )}
                        </div>

                        {item.needsConfiguration && (
                          <p className="text-[10px] text-amber-700 font-medium mt-1">
                            Tap your size circle above to confirm
                          </p>
                        )}
                      </div>

                      <div className="flex items-center justify-between mt-3 pt-2 border-t border-neutral-100">
                        {/* Quantity Selector */}
                        <div className="flex items-center border border-neutral-200 rounded text-xs bg-white">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, -1)}
                            className="px-2.5 py-1 text-neutral-500 hover:text-neutral-950 hover:bg-neutral-50 transition-colors cursor-pointer"
                          >
                            -
                          </button>
                          <span className="px-2 font-mono font-semibold text-neutral-900">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, 1)}
                            className="px-2.5 py-1 text-neutral-500 hover:text-neutral-950 hover:bg-neutral-50 transition-colors cursor-pointer"
                          >
                            +
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          className="text-neutral-400 hover:text-red-600 text-xs transition-colors p-1 cursor-pointer flex items-center gap-1"
                          aria-label="Remove item"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span className="text-[10px]">Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer Checkout Summary */}
          {items.length > 0 && (
            <div className="p-4 sm:p-5 border-t border-neutral-200 bg-neutral-50/70 space-y-3.5">
              <div className="space-y-1 text-xs">
                <div className="flex justify-between text-neutral-600">
                  <span>Subtotal</span>
                  <span className="font-mono font-bold text-neutral-950 text-sm">
                    £{subtotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-neutral-600">
                  <span>Tracked UK Shipping</span>
                  <span className="text-emerald-700 font-medium">
                    {subtotal >= 100 ? "FREE" : "£4.95 (Free over £100)"}
                  </span>
                </div>
              </div>

              {/* Loyalty Earn Alert */}
              <div className="p-2.5 bg-white border border-neutral-200 rounded-lg text-[11px] text-neutral-600 flex items-center justify-between">
                <span>Earn Selfmade Stars on this order:</span>
                <span className="font-bold text-[var(--color-brand-primary)]">
                  +{Math.round(subtotal)} Stars
                </span>
              </div>

              {/* Checkout Button */}
              <button
                type="button"
                onClick={handleCheckout}
                className="w-full flex items-center justify-center gap-2 bg-neutral-950 py-3.5 px-4 rounded-xl text-xs font-bold uppercase tracking-widest text-white hover:bg-neutral-800 transition-all shadow-md cursor-pointer"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              {/* Full Page Link */}
              <div className="flex items-center justify-between pt-1">
                <button
                  type="button"
                  onClick={handleExpandToFullPage}
                  className="text-[11px] font-medium text-neutral-500 hover:text-neutral-950 flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <span>Expand to dedicated bag page</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>

                <div className="flex items-center gap-1 text-[10px] text-neutral-400">
                  <ShieldCheck className="w-3.5 h-3.5 text-neutral-500" />
                  <span>256-bit Encrypted</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
