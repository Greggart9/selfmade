"use client";

import React, { useState, useMemo, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, Sparkles, SlidersHorizontal, ChevronDown, Check } from "lucide-react";
import { FEATURED_PRODUCTS } from "@/lib/data/products";
import { ProductCard } from "@/components/ui/ProductCard";

const CATEGORIES = [
  "All",
  "Outerwear",
  "Hoodies",
  "T-Shirts",
  "Knitwear",
  "Headwear",
  "Accessories",
];

function ShopContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");

  // Determine initial category from URL
  const activeCategoryFromUrl = useMemo(() => {
    if (!categoryParam) return "All";
    const match = CATEGORIES.find(
      (c) => c.toLowerCase() === categoryParam.toLowerCase()
    );
    return match || "All";
  }, [categoryParam]);

  const [selectedCategory, setSelectedCategory] = useState<string>(activeCategoryFromUrl);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [mobileFilterOpen, setMobileFilterOpen] = useState<boolean>(false);

  // Sync state when URL search param changes (back/forward navigation or external links)
  useEffect(() => {
    setSelectedCategory(activeCategoryFromUrl);
  }, [activeCategoryFromUrl]);

  // Update category and synchronize URL
  const handleCategorySelect = (cat: string) => {
    setSelectedCategory(cat);
    const params = new URLSearchParams(searchParams.toString());
    if (cat === "All") {
      params.delete("category");
    } else {
      params.set("category", cat.toLowerCase());
    }
    const queryString = params.toString();
    router.replace(queryString ? `/shop?${queryString}` : "/shop", { scroll: false });
  };

  // Reset all filters and URL query
  const handleResetFilters = () => {
    setSelectedCategory("All");
    setSearchQuery("");
    router.replace("/shop", { scroll: false });
  };

  // Filter products by selected category and search input
  const filteredProducts = useMemo(() => {
    return FEATURED_PRODUCTS.filter((product) => {
      // Category match
      const matchesCategory =
        selectedCategory === "All" ||
        product.category.toUpperCase() === selectedCategory.toUpperCase();

      // Search match
      const query = searchQuery.trim().toLowerCase();
      const displayName = product.name || product.title;
      const matchesSearch =
        !query ||
        displayName.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-white text-neutral-900 pt-36 sm:pt-44 lg:pt-48 pb-24">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* ======================================================
            HEADER (MATCHING USER ATTACHMENT REFERENCE)
           ====================================================== */}
        <div className="pt-2 sm:pt-4">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            {/* Left: Subtitle + Large Title */}
            <div>
              <p className="text-xs sm:text-sm font-medium text-neutral-500 tracking-normal">
                The full collection
              </p>
              <h1 className="mt-2 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-neutral-950 font-display">
                101 Drops & Capsule Archive
              </h1>
            </div>

            {/* Right: Editorial Description */}
            <div className="max-w-lg lg:text-right">
              <p className="text-xs sm:text-sm md:text-base text-neutral-600 leading-relaxed font-normal">
                Heavyweight 480GSM organic cotton, handcrafted silhouettes and limited editions —
                strictly 101 pieces per drop with free UK delivery over £100.
              </p>
            </div>
          </div>

          {/* Full-width Divider Line */}
          <div className="w-full border-t border-neutral-200 mt-8 mb-6" />

          {/* Controls Bar: Category Pills / Mobile Filter (Left) + Search Pill (Right) */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Desktop Category Filter Pills (hidden on mobile) */}
            <div className="hidden md:flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none no-scrollbar">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory.toLowerCase() === cat.toLowerCase();
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategorySelect(cat)}
                    className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-all duration-200 cursor-pointer ${
                      active
                        ? "bg-neutral-950 text-white font-semibold shadow-sm"
                        : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200 hover:text-neutral-950"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Mobile Category Icon Filter Button + Dropdown (visible on mobile only) */}
            <div className="relative md:hidden w-full">
              <button
                type="button"
                onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
                aria-label="Filter categories"
                className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-900 text-xs font-medium transition-colors cursor-pointer border border-neutral-200 shadow-xs"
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

              {mobileFilterOpen && (
                <div className="absolute left-0 right-0 top-full mt-2 z-30 bg-white border border-neutral-200 rounded-2xl shadow-xl p-2 flex flex-col gap-1">
                  {CATEGORIES.map((cat) => {
                    const active = selectedCategory.toLowerCase() === cat.toLowerCase();
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => {
                          handleCategorySelect(cat);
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

            {/* Search Pill Input */}
            <div className="relative shrink-0 w-full sm:w-auto">
              <Search className="w-4 h-4 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search collection"
                className="w-full sm:w-64 md:w-72 bg-neutral-100 hover:bg-neutral-150 focus:bg-white text-neutral-900 placeholder:text-neutral-400 pl-10 pr-4 py-2.5 rounded-full text-xs sm:text-sm font-medium focus:outline-none focus:ring-1 focus:ring-neutral-400 border border-transparent transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 text-xs font-semibold cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </div>

        {/* ======================================================
            PRODUCT GRID (USING UNIFIED PRODUCTCARD)
           ====================================================== */}
        <div className="mt-10 sm:mt-12">
          {filteredProducts.length === 0 ? (
            <div className="py-24 text-center">
              <p className="text-neutral-400 text-sm">
                No limited drops found matching &quot;{searchQuery || selectedCategory}&quot;.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-4 px-6 py-2 bg-neutral-900 text-white text-xs font-semibold uppercase tracking-wider rounded-full hover:bg-neutral-800 transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 sm:gap-x-6 gap-y-10 sm:gap-y-12">
              {filteredProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          )}
        </div>

        {/* Scarcity Brand Footnote */}
        <div className="mt-20 border-t border-neutral-200 pt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-neutral-500">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[var(--color-brand-primary)]" />
            <span className="font-semibold text-neutral-900 uppercase tracking-wider">
              The 101 Scarcity Guarantee
            </span>
            <span>— Strictly 101 pieces per silhouette. No reprints or secondary runs.</span>
          </div>
          <span className="font-mono text-[11px] text-neutral-400">
            London Atelier Archive Registry
          </span>
        </div>
      </div>
    </div>
  );
}

export function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white pt-36 flex items-center justify-center">
          <div className="w-6 h-6 border-2 border-neutral-300 border-t-neutral-900 rounded-full animate-spin" />
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}

export default ShopPage;
