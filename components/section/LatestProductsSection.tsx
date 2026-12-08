"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowUpRight, SlidersHorizontal, ChevronDown, Check } from "lucide-react";
import { FEATURED_PRODUCTS } from "@/lib/data/products";
import { ProductCard } from "@/components/ui/ProductCard";

const CATEGORIES = ["All", "Outerwear", "Hoodies", "T-Shirts", "Knitwear"];

export function LatestProductsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [mobileFilterOpen, setMobileFilterOpen] = useState<boolean>(false);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === "All") {
      return FEATURED_PRODUCTS.slice(0, 4);
    }
    const filtered = FEATURED_PRODUCTS.filter(
      (p) => p.category.toLowerCase() === selectedCategory.toLowerCase()
    );
    return filtered.length > 0 ? filtered.slice(0, 4) : FEATURED_PRODUCTS.slice(0, 4);
  }, [selectedCategory]);

  return (
    <section
      className="relative w-full bg-white text-neutral-950 py-20 sm:py-24 lg:py-28 px-4 sm:px-8 lg:px-12 overflow-hidden border-b border-neutral-200"
      id="latest-drops"
    >
      <div className="max-w-[1320px] mx-auto">
        {/* SECTION HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[var(--color-brand-primary)] animate-pulse" />
              <span className="font-mono text-[10px] sm:text-xs tracking-[0.2em] uppercase text-[var(--color-brand-primary)] font-bold">
                DROP 01 · JUST LANDED
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-neutral-950 leading-[1.05]">
              Fresh from the drop.
            </h2>

            <p className="text-sm text-neutral-600 max-w-md leading-relaxed">
              Made with intention. Released strictly in 101 numbered pieces.
              Once they're gone, they enter the permanent archive.
            </p>
          </div>

          <Link
            href="/shop"
            className="group inline-flex items-center gap-2 self-start sm:self-auto text-xs font-mono font-bold tracking-[0.16em] uppercase text-neutral-950 hover:text-[var(--color-brand-primary)] transition-colors"
          >
            Shop All
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* CATEGORY CONTROLS: DESKTOP PILLS + MOBILE FILTER ICON DROPDOWN */}
        <div className="mb-8">
          {/* Desktop Pills (hidden on mobile) */}
          <div className="hidden md:flex items-center gap-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory.toLowerCase() === cat.toLowerCase();
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer ${
                    active
                      ? "bg-neutral-950 text-white font-semibold shadow-sm"
                      : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200 hover:text-neutral-950"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Mobile Icon Filter (visible on mobile only) */}
          <div className="relative md:hidden w-full">
            <button
              type="button"
              onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
              aria-label="Filter categories"
              className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-full bg-neutral-100 hover:bg-neutral-150 text-neutral-900 text-xs font-medium transition-colors cursor-pointer border border-neutral-200 shadow-xs"
            >
              <span className="flex items-center gap-2">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[var(--color-brand-primary)]" />
                <span className="text-neutral-500">Filter:</span>
                <span className="font-semibold text-neutral-950">{selectedCategory}</span>
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-neutral-500 transition-transform duration-200 ${
                  mobileFilterOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Mobile Dropdown Menu */}
            {mobileFilterOpen && (
              <div className="absolute left-0 right-0 top-full mt-2 z-30 bg-white border border-neutral-200 rounded-2xl shadow-xl p-2 flex flex-col gap-1">
                {CATEGORIES.map((cat) => {
                  const active = selectedCategory.toLowerCase() === cat.toLowerCase();
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(cat);
                        setMobileFilterOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? "bg-neutral-950 text-white font-semibold"
                          : "text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950"
                      }`}
                    >
                      <span>{cat}</span>
                      {active && <Check className="w-3.5 h-3.5 text-white" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* PRODUCT GRID (USING UNIFIED PRODUCTCARD) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 sm:gap-x-6 gap-y-10">
          {filteredProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export const LatestProducts = LatestProductsSection;
export default LatestProductsSection;
