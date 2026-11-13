"use client";

import React, { useState } from "react";
import { FEATURED_PRODUCTS } from "@/lib/data/products";
import { ProductCard } from "@/components/storefront/ProductCard";
import { SlidersHorizontal } from "lucide-react";

export default function ShopPage() {
  const [selectedFilter, setSelectedFilter] = useState<"all" | "active" | "archive">("all");

  const filteredProducts = FEATURED_PRODUCTS.filter((product) => {
    if (selectedFilter === "active") return product.isDropActive;
    if (selectedFilter === "archive") return !product.isDropActive;
    return true;
  });

  return (
    <div className="min-h-screen bg-white">
      {/* Category Header */}
      <div className="border-b border-neutral-200 bg-neutral-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-2">
          <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-500">
            London Atelier Release
          </span>
          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-black">
            The 101 Drops Catalogue
          </h1>
          <p className="text-xs sm:text-sm text-neutral-600 max-w-xl leading-relaxed">
            Every garment is strictly capped at 101 numbered pieces worldwide. Once sold out,
            each edition enters the permanent archive and will never be reproduced.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Filter / Tabs Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-8 border-b border-neutral-200 gap-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider">
            <button
              onClick={() => setSelectedFilter("all")}
              className={`px-4 py-2 transition-colors ${
                selectedFilter === "all"
                  ? "bg-black text-white"
                  : "bg-neutral-100 text-neutral-600 hover:text-black"
              }`}
            >
              All Drops ({FEATURED_PRODUCTS.length})
            </button>
            <button
              onClick={() => setSelectedFilter("active")}
              className={`px-4 py-2 transition-colors ${
                selectedFilter === "active"
                  ? "bg-black text-white"
                  : "bg-neutral-100 text-neutral-600 hover:text-black"
              }`}
            >
              Available Now ({FEATURED_PRODUCTS.filter((p) => p.isDropActive).length})
            </button>
            <button
              onClick={() => setSelectedFilter("archive")}
              className={`px-4 py-2 transition-colors ${
                selectedFilter === "archive"
                  ? "bg-black text-white"
                  : "bg-neutral-100 text-neutral-600 hover:text-black"
              }`}
            >
              Upcoming & Archive ({FEATURED_PRODUCTS.filter((p) => !p.isDropActive).length})
            </button>
          </div>

          <div className="text-xs text-neutral-500 font-medium">
            Showing {filteredProducts.length} limited editions
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Scarcity Notice */}
        <div className="mt-20 p-8 border border-neutral-200 bg-neutral-50 text-center max-w-2xl mx-auto space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-widest text-black">
            The 101 Scarcity Guarantee
          </h3>
          <p className="text-xs text-neutral-600 leading-relaxed">
            All Selfmade releases are individually stamped and recorded in the brand registry.
            Allocations cannot be reserved without checkout completion.
          </p>
        </div>
      </div>
    </div>
  );
}
