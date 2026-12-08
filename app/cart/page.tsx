"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShoppingBag,
  Trash2,
  ArrowRight,
  ShieldCheck,
  Truck,
  ArrowLeft,
  AlertCircle,
  Star,
  Sparkles,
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

export function CartPage() {
  const {
    items,
    removeItem,
    updateQuantity,
    updateItemOptions,
    subtotal,
    totalCount,
    clearCart,
  } = useCart();

  const [validationError, setValidationError] = useState<string | null>(null);

  // Dynamic fallback resolver for any item in cart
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
        `Please confirm your size for "${unconfirmed.title}" before proceeding to checkout.`
      );
      return;
    }
    setValidationError(null);
    alert(
      `Proceeding to encrypted Stripe Checkout for £${subtotal.toFixed(
        2
      )}. Apple Pay & Google Pay supported.`
    );
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900 pt-36 sm:pt-44 lg:pt-48 pb-24">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Header Breadcrumb */}
        <div className="flex items-center justify-between pb-6 border-b border-neutral-200">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[var(--color-brand-primary)]">
              Atelier Bag
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950 font-display mt-1">
              Your Bag ({totalCount})
            </h1>
          </div>

          <LiquidCarveButton
            href="/shop"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-neutral-100 text-neutral-800 border border-neutral-200 text-xs font-semibold shadow-xs"
            hoverClassName="bg-neutral-950 text-white"
          >
            <ArrowLeft className="w-3.5 h-3.5 mr-1" />
            <span>Continue Shopping</span>
          </LiquidCarveButton>
        </div>

        {validationError && (
          <div className="mt-6 bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-center gap-3 text-xs text-amber-800">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
            <span>{validationError}</span>
          </div>
        )}

        {items.length === 0 ? (
          <div className="py-24 text-center space-y-4 max-w-md mx-auto">
            <div className="w-16 h-16 rounded-full bg-neutral-100 flex items-center justify-center mx-auto text-neutral-400">
              <ShoppingBag className="w-7 h-7 stroke-[1.5]" />
            </div>
            <h2 className="text-lg font-bold text-neutral-900">
              Your bag is currently empty
            </h2>
            <p className="text-xs text-neutral-500 leading-relaxed">
              Explore our strictly limited 101-piece streetwear drops and secure your allocation
              before editions are locked in the archive.
            </p>
            <LiquidCarveButton
              href="/shop"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-neutral-950 text-white text-xs font-bold uppercase tracking-wider shadow-md"
              hoverClassName="bg-[var(--color-brand-primary)] text-white"
            >
              <span>Explore The Drops</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </LiquidCarveButton>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Left Column: Items List */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between text-xs text-neutral-500 pb-2">
                <span>Items held for 10:00 mins (101 Allocation Cap)</span>
                <button
                  type="button"
                  onClick={clearCart}
                  className="hover:text-red-600 transition-colors cursor-pointer"
                >
                  Clear Bag
                </button>
              </div>

              <div className="space-y-4">
                {items.map((item) => {
                  const { sizes, colors, getColorHex, slug } = getOptions(item);
                  const currentSize = item.size || sizes[0];
                  const currentColor = item.colorway || colors[0];

                  return (
                    <div
                      key={item.id}
                      className="flex flex-col sm:flex-row gap-4 p-4 rounded-xl border border-neutral-200 bg-neutral-50/40 hover:bg-neutral-50/70 transition-colors"
                    >
                      <div className="h-28 w-24 sm:h-32 sm:w-28 flex-shrink-0 overflow-hidden rounded-lg bg-neutral-100 border border-neutral-200">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-full w-full object-cover object-center"
                        />
                      </div>

                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start gap-3">
                            <Link
                              href={`/product/${slug}`}
                              className="font-display font-semibold text-sm sm:text-base text-neutral-950 hover:text-[var(--color-brand-primary)] transition-colors"
                            >
                              {item.title}
                            </Link>
                            <span className="font-mono font-bold text-sm sm:text-base text-neutral-950 whitespace-nowrap">
                              £{(item.price * item.quantity).toFixed(2)}
                            </span>
                          </div>

                          {/* COMPACT CIRCLE CONTROLS (SIZE & COLOR) */}
                          <div className="mt-3 pt-3 border-t border-neutral-200/60 space-y-2">
                            {/* Size Selection Circles */}
                            <div className="flex items-center gap-2.5">
                              <span className="text-[11px] uppercase font-mono text-neutral-400 shrink-0">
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
                                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all cursor-pointer ${
                                        isSelected
                                          ? "bg-neutral-950 text-white shadow-sm ring-1 ring-neutral-950"
                                          : "bg-white text-neutral-700 hover:bg-neutral-100 border border-neutral-300"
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
                                  className="text-xs font-mono text-neutral-400 hover:text-neutral-950 underline ml-auto transition-colors"
                                >
                                  Details ↗
                                </Link>
                              )}
                            </div>

                            {/* Color Swatch Circles */}
                            {colors.length > 1 && (
                              <div className="flex items-center gap-2.5">
                                <span className="text-[11px] uppercase font-mono text-neutral-400 shrink-0">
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
                                        className={`w-5 h-5 rounded-full border transition-all cursor-pointer ${
                                          isSelected
                                            ? "ring-2 ring-neutral-950 ring-offset-1.5 scale-110 border-black/20"
                                            : "border-black/15 hover:scale-105 opacity-80 hover:opacity-100"
                                        }`}
                                        style={{ backgroundColor: hex }}
                                      />
                                    );
                                  })}
                                </div>
                                <span className="text-xs font-medium text-neutral-800 ml-1 truncate">
                                  {currentColor}
                                </span>
                              </div>
                            )}
                          </div>

                          {item.needsConfiguration && (
                            <p className="text-xs text-amber-700 font-medium mt-2 flex items-center gap-1">
                              <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                              Please tap your size circle above before checkout
                            </p>
                          )}
                        </div>

                        {/* Quantity & Remove Row */}
                        <div className="flex items-center justify-between mt-4 pt-3 border-t border-neutral-200/60">
                          <div className="flex items-center border border-neutral-300 rounded-lg text-xs bg-white">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, -1)}
                              className="px-3 py-1.5 text-neutral-600 hover:text-neutral-950 hover:bg-neutral-100 transition-colors cursor-pointer"
                            >
                              -
                            </button>
                            <span className="px-3 font-mono font-semibold text-neutral-900">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, 1)}
                              className="px-3 py-1.5 text-neutral-600 hover:text-neutral-950 hover:bg-neutral-100 transition-colors cursor-pointer"
                            >
                              +
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            className="text-xs text-neutral-400 hover:text-red-600 transition-colors flex items-center gap-1 cursor-pointer p-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Order Summary */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-neutral-200 bg-neutral-50/60 p-6 sm:p-8 space-y-6 sticky top-28">
                <h3 className="font-display font-bold text-lg text-neutral-950">
                  Order Summary
                </h3>

                <div className="space-y-2.5 text-xs sm:text-sm">
                  <div className="flex justify-between text-neutral-600">
                    <span>Subtotal</span>
                    <span className="font-mono font-bold text-neutral-950">
                      £{subtotal.toFixed(2)}
                    </span>
                  </div>

                  <div className="flex justify-between text-neutral-600">
                    <span>Tracked UK Delivery</span>
                    <span className="font-medium text-emerald-700">
                      {subtotal >= 100 ? "FREE" : "£4.95 (Free over £100)"}
                    </span>
                  </div>

                  <div className="flex justify-between text-neutral-600">
                    <span>Estimated VAT</span>
                    <span>Included</span>
                  </div>

                  <div className="border-t border-neutral-200 pt-3 flex justify-between text-base font-bold text-neutral-950">
                    <span>Total</span>
                    <span className="font-mono text-lg">£{subtotal.toFixed(2)}</span>
                  </div>
                </div>

                {/* Stars Rewards */}
                <div className="p-3.5 bg-white border border-neutral-200 rounded-xl flex items-center justify-between text-xs text-neutral-700">
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
                    <span>Selfmade Stars Earned:</span>
                  </div>
                  <span className="font-bold text-[var(--color-brand-primary)]">
                    +{Math.round(subtotal)} Stars
                  </span>
                </div>

                {/* Checkout CTA */}
                <button
                  type="button"
                  onClick={handleCheckout}
                  className="w-full flex items-center justify-center gap-2 bg-neutral-950 py-4 px-6 rounded-xl text-xs font-bold uppercase tracking-widest text-white hover:bg-neutral-800 transition-all shadow-md cursor-pointer"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {/* Guarantees */}
                <div className="space-y-2.5 text-xs text-neutral-500 pt-2 border-t border-neutral-200">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-neutral-800 shrink-0" />
                    <span>Encrypted 256-Bit Checkout • Apple Pay & Google Pay</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-neutral-800 shrink-0" />
                    <span>14-Day London Studio Returns & Size Exchanges</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[var(--color-brand-primary)] shrink-0" />
                    <span>Strictly 101 Numbered Edition Authenticity</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CartPage;
