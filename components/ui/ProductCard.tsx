"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Heart, ShoppingBag, Check } from "lucide-react";
import { motion } from "framer-motion";
import { Product } from "@/types/product";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { addItem, openCart } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const wishlisted = isWishlisted(product.id);
  const remainingCount = product.remaining ?? product.stockRemaining;
  const isSoldOut =
    product.isSoldOut || (remainingCount === 0 && !product.isDropActive);

  const displayName = product.name || product.title;
  const primaryImage =
    product.image || product.images?.primary || "/assets/asset6.jpg";
  const hoverImg =
    product.hoverImage || product.images?.secondary || primaryImage;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (isSoldOut) return;

    // Add to cart with default options and prompt size configuration inside cart if multiple sizes
    addItem(product, undefined, undefined, 1, true);
    openCart();
    setJustAdded(true);

    setTimeout(() => {
      setJustAdded(false);
    }, 1800);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.05, 0.4),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`group flex flex-col select-none ${
        isSoldOut ? "cursor-not-allowed" : ""
      }`}
    >
      {/* ======================================================
          IMAGE CONTAINER (LINK IF AVAILABLE, DISABLED IF SOLD OUT)
         ====================================================== */}
      <div
        className={`relative aspect-[4/5] overflow-hidden bg-[var(--color-surface)] border border-neutral-200/80 shadow-sm ${
          isSoldOut ? "cursor-not-allowed" : ""
        }`}
      >
        {isSoldOut ? (
          <div className="absolute inset-0 z-0 block cursor-not-allowed">
            {/* PRIMARY IMAGE DIMMED / DESATURATED */}
            <img
              src={primaryImage}
              alt={displayName}
              className="absolute inset-0 w-full h-full object-cover grayscale-[35%] opacity-75 cursor-not-allowed"
              draggable={false}
            />
            {/* SUBTLE DARKENING OVERLAY */}
            <div className="absolute inset-0 bg-black/15 pointer-events-none cursor-not-allowed" />
          </div>
        ) : (
          <Link
            href={`/product/${product.slug}`}
            className="absolute inset-0 z-0 block cursor-pointer"
          >
            {/* PRIMARY IMAGE */}
            <img
              src={primaryImage}
              alt={displayName}
              className="absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.06] group-hover:opacity-0"
              draggable={false}
            />

            {/* HOVER ALTERNATE IMAGE */}
            <img
              src={hoverImg}
              alt={`${displayName} alternate view`}
              className="absolute inset-0 w-full h-full object-cover opacity-0 scale-[1.04] group-hover:opacity-100 group-hover:scale-100 transition-all duration-700 ease-out"
              draggable={false}
            />

            {/* SUBTLE CONTRAST VIGNETTE */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10 pointer-events-none opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
          </Link>
        )}

        {/* ======================================================
            TOP ROW: STATUS BADGES (ONLY FOR ACTIVE ITEMS)
           ====================================================== */}
        {!isSoldOut && (
          <div className="absolute top-3.5 left-3.5 right-3.5 flex items-start justify-between z-10 pointer-events-none">
            {/* Top Left: Clean Tag (Single badge only; no 101 or iconic tag) */}
            <div className="pointer-events-auto">
              {(() => {
                const cleanTag = (product.tags || [])
                  .map((t) => t.label)
                  .find((label) => !/101|iconic/i.test(label));
                if (cleanTag) {
                  return (
                    <span className="inline-block w-fit px-3 py-1.5 bg-[var(--color-brand-primary)] text-white text-[9px] font-mono font-bold tracking-[0.14em] -rotate-[10deg] shadow-sm">
                      {cleanTag}
                    </span>
                  );
                }
                return null;
              })()}
            </div>
          </div>
        )}

        {/* ======================================================
            BOTTOM ROW: "ADD TO BAG" & WISHLIST (ONLY FOR ACTIVE ITEMS)
            (NO BUTTONS SHOWN WHEN PRODUCT IS SOLD OUT)
           ====================================================== */}
        {!isSoldOut && (
          <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2.5 z-20 pointer-events-none">
            {/* Bottom Left: Add to Bag button */}
            <div className="pointer-events-auto flex-1">
              <button
                type="button"
                onClick={handleAddToCart}
                className={`h-10 px-4 rounded-sm flex items-center justify-center gap-2 text-[10px] sm:text-[11px] font-bold tracking-[0.12em] uppercase opacity-90 sm:opacity-0 sm:translate-y-2 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 transition-all duration-300 shadow-md cursor-pointer ${
                  justAdded
                    ? "bg-emerald-600 text-white"
                    : "bg-[var(--color-surface)] text-neutral-950 hover:bg-[var(--color-brand-primary)] hover:text-white active:scale-[0.98]"
                }`}
              >
                {justAdded ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-white" />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Add to Bag</span>
                  </>
                )}
              </button>
            </div>

            {/* Bottom Right: Wishlist Heart Button (Reveals on Hover) */}
            <div className="pointer-events-auto shrink-0">
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  toggleWishlist(product.id);
                }}
                aria-label={
                  wishlisted ? "Remove from wishlist" : "Add to wishlist"
                }
                aria-pressed={wishlisted}
                className="w-10 h-10 rounded-full bg-black/45 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-[var(--color-brand-primary)] hover:border-[var(--color-brand-primary)] opacity-90 sm:opacity-0 sm:translate-y-2 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 transition-all duration-300 active:scale-90 cursor-pointer shadow-sm"
              >
                <Heart
                  className={`w-[17px] h-[17px] transition-all ${
                    wishlisted
                      ? "fill-[var(--color-brand-accent-light)] text-[var(--color-brand-accent-light)]"
                      : "text-white"
                  }`}
                />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ======================================================
          PRODUCT INFORMATION DETAILS
         ====================================================== */}
      <div className="pt-4 space-y-2.5">
        {/* Name + Price */}
        <div className="flex items-start justify-between gap-3">
          {isSoldOut ? (
            <span
              className="font-display text-[15px] sm:text-base font-semibold text-neutral-500 tracking-tight line-clamp-1 cursor-not-allowed"
              title="Sold Out"
            >
              {displayName}
            </span>
          ) : (
            <Link
              href={`/product/${product.slug}`}
              className="font-display text-[15px] sm:text-base font-semibold text-neutral-900 tracking-tight group-hover:text-[var(--color-brand-primary)] transition-colors line-clamp-1 cursor-pointer"
            >
              {displayName}
            </Link>
          )}

          <span
            className={`font-mono text-sm font-semibold whitespace-nowrap ${
              isSoldOut ? "text-neutral-400" : "text-neutral-900"
            }`}
          >
            {product.priceFormatted || `£${product.price}`}
          </span>
        </div>

        {/* Category + Scarcity */}
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-mono tracking-[0.15em] uppercase text-neutral-500">
            {product.category}
          </span>

          <span
            className={`text-[10px] font-mono font-medium ${
              isSoldOut
                ? "text-neutral-500 tracking-wider"
                : remainingCount <= 15
                ? "text-[var(--color-brand-primary)]"
                : "text-neutral-500"
            }`}
          >
            {isSoldOut
              ? "SOLD OUT"
              : remainingCount != null
              ? `${remainingCount}/101 LEFT`
              : "LIMITED DROP"}
          </span>
        </div>

        {/* Stock Scarcity Progress Bar */}
        {!isSoldOut && remainingCount != null && (
          <div className="w-full h-[2.5px] bg-neutral-200 overflow-hidden rounded-full mt-1">
            <div
              className="h-full bg-[var(--color-brand-primary)] rounded-full transition-all duration-500"
              style={{
                width: `${Math.min(
                  100,
                  Math.max(0, (remainingCount / 101) * 100)
                )}%`,
              }}
            />
          </div>
        )}
      </div>
    </motion.article>
  );
}
