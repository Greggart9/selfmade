"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Product } from "@/types/product";
import { useCart } from "@/context/CartContext";
import { Plus, Check } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const [hovered, setHovered] = useState(false);
  const [added, setAdded] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div
      className="group relative flex flex-col bg-white"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Product Image Frame */}
      <Link
        href={`/product/${product.slug}`}
        className="relative aspect-[3/4] w-full overflow-hidden bg-neutral-100"
      >
        <img
          src={
            hovered && product.images.secondary
              ? product.images.secondary
              : product.images.primary
          }
          alt={product.images.alt}
          className="h-full w-full object-cover object-center transition-all duration-500 group-hover:scale-105"
        />

        {/* Status Badge */}
        {product.badge && (
          <div className="absolute top-3 left-3">
            <span className="bg-black/90 backdrop-blur-sm px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-white">
              {product.badge}
            </span>
          </div>
        )}

        {/* Stock / Scarcity Badge */}
        <div className="absolute top-3 right-3">
          <span className="bg-white/95 backdrop-blur-sm px-2 py-0.5 text-[9px] font-semibold tracking-wider text-black border border-black/10">
            {product.stockRemaining}/{product.stockLimit} REMAINING
          </span>
        </div>

        {/* Quick Add Overlay on Desktop Hover */}
        {product.isDropActive && (
          <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 hidden sm:block">
            <button
              onClick={handleQuickAdd}
              className="w-full bg-white/95 backdrop-blur-md text-black hover:bg-black hover:text-white py-2.5 text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 shadow-sm border border-black/10"
            >
              {added ? (
                <>
                  <Check className="h-3.5 w-3.5 text-green-600" />
                  <span>Added to Bag</span>
                </>
              ) : (
                <>
                  <Plus className="h-3.5 w-3.5" />
                  <span>Quick Add</span>
                </>
              )}
            </button>
          </div>
        )}
      </Link>

      {/* Product Info */}
      <div className="pt-3 pb-2 flex flex-col justify-between flex-1">
        <div>
          <span className="text-[10px] uppercase tracking-widest text-neutral-400 font-medium">
            Edition of 101
          </span>
          <h3 className="text-xs sm:text-sm font-bold uppercase tracking-tight text-black mt-0.5 group-hover:underline">
            <Link href={`/product/${product.slug}`}>{product.title}</Link>
          </h3>
        </div>

        <div className="mt-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs sm:text-sm font-semibold text-black">
              £{product.price.toFixed(2)}
            </span>
            {product.compareAtPrice && (
              <span className="text-[11px] text-neutral-400 line-through">
                £{product.compareAtPrice.toFixed(2)}
              </span>
            )}
          </div>

          {/* Mobile quick add button */}
          {product.isDropActive && (
            <button
              onClick={handleQuickAdd}
              className="sm:hidden p-1.5 border border-black text-black active:bg-black active:text-white rounded-none"
              aria-label="Add to bag"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
