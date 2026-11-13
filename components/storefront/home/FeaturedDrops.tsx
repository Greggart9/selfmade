import React from "react";
import Link from "next/link";
import { FEATURED_PRODUCTS } from "@/lib/data/products";
import { ProductCard } from "@/components/storefront/ProductCard";
import { ArrowRight } from "lucide-react";

export function FeaturedDrops() {
  // Show 4 maximum products on homepage
  const displayProducts = FEATURED_PRODUCTS.slice(0, 4);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-4 border-b border-neutral-200 gap-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-500">
            Active Releases
          </span>
          <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-black mt-1">
            Current 101 Drops
          </h2>
        </div>

        <Link
          href="/shop"
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-black hover:text-neutral-600 group"
        >
          <span>View Full Archive</span>
          <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* 4-Item Responsive Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
        {displayProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Bottom Info Banner */}
      <div className="mt-12 p-4 bg-neutral-50 border border-neutral-200 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-600 gap-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-black" />
          <span className="font-semibold text-black uppercase tracking-wider">
            UK & Global Dispatch:
          </span>
          <span>Orders ship with tracked signature confirmation.</span>
        </div>
        <Link
          href="/about"
          className="underline font-medium hover:text-black transition-colors"
        >
          How 101 drops work ➔
        </Link>
      </div>
    </section>
  );
}
