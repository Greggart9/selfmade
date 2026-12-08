"use client";

import React from "react";
import Link from "next/link";
import { Heart, ArrowRight, Trash2, ShoppingBag } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { FEATURED_PRODUCTS } from "@/lib/data/products";
import { LiquidCarveButton } from "@/components/ui/LiquidCarveButton";

export function WishlistPage() {
  const { wishlist, toggleWishlist, clearWishlist } = useWishlist();
  const { addItem } = useCart();

  const wishlistedProducts = FEATURED_PRODUCTS.filter((product) =>
    wishlist.includes(product.id)
  );

  return (
    <div className="min-h-screen bg-white text-neutral-900 pt-36 sm:pt-44 lg:pt-48 pb-24">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-6 border-b border-neutral-200 gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[var(--color-brand-primary)]">
              Personal Archive
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950 font-display mt-1">
              Your Wishlist ({wishlistedProducts.length})
            </h1>
          </div>

          {wishlistedProducts.length > 0 && (
            <button
              type="button"
              onClick={clearWishlist}
              className="text-xs text-neutral-500 hover:text-red-600 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Clear Wishlist
            </button>
          )}
        </div>

        {/* Content */}
        {wishlistedProducts.length === 0 ? (
          <div className="py-24 text-center space-y-4 max-w-md mx-auto">
            <div className="w-16 h-16 rounded-full bg-neutral-100 flex items-center justify-center mx-auto text-neutral-400">
              <Heart className="w-7 h-7 stroke-[1.5]" />
            </div>
            <h2 className="text-lg font-bold text-neutral-900">
              Your wishlist is currently empty
            </h2>
            <p className="text-xs text-neutral-500 leading-relaxed">
              Explore our strictly limited 101-piece streetwear drops and tap the heart icon on
              any silhouette to save it to your wishlist.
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
            {wishlistedProducts.map((product) => {
              const remainingCount = product.remaining ?? product.stockRemaining;
              const isSoldOut =
                product.isSoldOut || (remainingCount === 0 && !product.isDropActive);

              return (
                <div
                  key={product.id}
                  className={`group flex flex-col rounded-xl overflow-hidden border border-neutral-200 bg-white shadow-sm ${
                    isSoldOut ? "cursor-not-allowed opacity-85" : ""
                  }`}
                >
                  <div className="relative aspect-[4/5] bg-neutral-900 overflow-hidden">
                    {isSoldOut ? (
                      <div className="block h-full w-full cursor-not-allowed">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover grayscale-[35%] opacity-75"
                        />
                      </div>
                    ) : (
                      <Link href={`/product/${product.slug}`} className="block h-full w-full cursor-pointer">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </Link>
                    )}

                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id)}
                      className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-[var(--color-brand-primary)] transition-colors cursor-pointer"
                      aria-label="Remove from wishlist"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="p-4 flex flex-col flex-1 justify-between gap-3">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        {isSoldOut ? (
                          <span className="font-semibold text-sm text-neutral-500 cursor-not-allowed">
                            {product.name}
                          </span>
                        ) : (
                          <Link
                            href={`/product/${product.slug}`}
                            className="font-semibold text-sm text-neutral-900 hover:text-[var(--color-brand-primary)] transition-colors"
                          >
                            {product.name}
                          </Link>
                        )}
                        <span className="font-mono text-sm font-bold text-neutral-900">
                          {product.priceFormatted || `£${product.price}`}
                        </span>
                      </div>
                      <p className="text-[11px] font-mono text-neutral-500 uppercase mt-1">
                        {product.category} • {isSoldOut ? "SOLD OUT" : `${remainingCount}/101 Left`}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 pt-2 border-t border-neutral-100">
                      <button
                        type="button"
                        disabled={isSoldOut}
                        onClick={() => addItem(product)}
                        className={`flex-1 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors ${
                          isSoldOut
                            ? "bg-neutral-100 text-neutral-400 cursor-not-allowed"
                            : "bg-neutral-950 text-white hover:bg-neutral-800 cursor-pointer"
                        }`}
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>{isSoldOut ? "Sold Out" : "Add to Bag"}</span>
                      </button>

                      {!isSoldOut && (
                        <Link
                          href={`/product/${product.slug}`}
                          className="px-3 py-2.5 rounded-lg border border-neutral-300 text-xs font-semibold hover:border-neutral-950 transition-colors"
                        >
                          Details
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default WishlistPage;
