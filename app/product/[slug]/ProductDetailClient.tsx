"use client";

import React, { useState } from "react";
import { Product } from "@/types/product";
import { useCart } from "@/context/CartContext";
import { ShoppingBag, Check, ShieldCheck, Truck, RefreshCw, Star } from "lucide-react";
import Link from "next/link";

export function ProductDetailClient({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || "One Size");
  const [selectedColor, setSelectedColor] = useState(product.colorways[0] || "Standard");
  const [activeImage, setActiveImage] = useState(product.images.primary);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addItem(product, selectedSize, selectedColor);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const imagesList = [product.images.primary, product.images.secondary].filter(Boolean) as string[];

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb Bar */}
      <div className="border-b border-neutral-100 py-3 px-4 sm:px-6 lg:px-8 text-[11px] text-neutral-500 max-w-7xl mx-auto flex items-center gap-2">
        <Link href="/" className="hover:text-black">
          Home
        </Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-black">
          The Drops
        </Link>
        <span>/</span>
        <span className="text-black font-semibold uppercase">{product.title}</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Left Column: Image Showcase */}
          <div className="lg:col-span-7 space-y-4">
            <div className="aspect-[3/4] w-full overflow-hidden bg-neutral-100 border border-neutral-200">
              <img
                src={activeImage}
                alt={product.images.alt}
                className="h-full w-full object-cover object-center"
              />
            </div>

            {/* Thumbnail switcher */}
            {imagesList.length > 1 && (
              <div className="flex gap-3">
                {imagesList.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(img)}
                    className={`h-24 w-20 overflow-hidden border transition-all ${
                      activeImage === img ? "border-black ring-1 ring-black" : "border-neutral-200 opacity-60"
                    }`}
                  >
                    <img src={img} alt="thumbnail" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Product Purchasing Details */}
          <div className="lg:col-span-5 flex flex-col justify-start space-y-6">
            {/* Scarcity Tag */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-500">
                  Strictly 101 Pieces
                </span>
                <span className="px-2.5 py-0.5 bg-black text-white text-[10px] font-bold tracking-wider uppercase">
                  {product.badge || "Limited Edition"}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-black">
                {product.title}
              </h1>

              {/* Price */}
              <div className="flex items-baseline gap-3 pt-1">
                <span className="text-xl font-bold text-black">£{product.price.toFixed(2)}</span>
                {product.compareAtPrice && (
                  <span className="text-sm text-neutral-400 line-through">
                    £{product.compareAtPrice.toFixed(2)}
                  </span>
                )}
                <span className="text-[11px] text-neutral-500">VAT Included</span>
              </div>
            </div>

            {/* Real-time Scarcity Tracker */}
            <div className="p-3.5 bg-neutral-50 border border-neutral-200 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-black uppercase tracking-wider">
                  Live Drop Allocation
                </span>
                <span className="font-bold text-neutral-800">
                  {product.stockRemaining} of {product.stockLimit} Left
                </span>
              </div>
              <div className="w-full bg-neutral-200 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-black h-full transition-all duration-500"
                  style={{
                    width: `${Math.round((product.stockRemaining / product.stockLimit) * 100)}%`,
                  }}
                />
              </div>
              <p className="text-[10px] text-neutral-500">
                When sold out, this edition will be permanently locked in the archive.
              </p>
            </div>

            {/* Colorway Picker */}
            {product.colorways.length > 0 && (
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-black block">
                  Colorway: <span className="font-normal text-neutral-600">{selectedColor}</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.colorways.map((col) => (
                    <button
                      key={col}
                      onClick={() => setSelectedColor(col)}
                      className={`px-3.5 py-2 text-xs font-medium uppercase border transition-all ${
                        selectedColor === col
                          ? "border-black bg-black text-white font-semibold"
                          : "border-neutral-300 text-neutral-700 hover:border-black"
                      }`}
                    >
                      {col}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size Selector */}
            {product.sizes.length > 0 && (
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold uppercase tracking-wider text-black">
                    Select Size: <span className="font-normal text-neutral-600">{selectedSize}</span>
                  </label>
                  <span className="text-[11px] text-neutral-500 underline cursor-pointer">
                    Size Guide
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {product.sizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`py-3 text-xs font-bold uppercase border transition-all ${
                        selectedSize === sz
                          ? "border-black bg-black text-white"
                          : "border-neutral-300 text-neutral-700 hover:border-black"
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Add to Bag Action */}
            <div className="pt-2 space-y-3">
              <button
                onClick={handleAddToCart}
                disabled={!product.isDropActive}
                className={`w-full py-4 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-md ${
                  product.isDropActive
                    ? "bg-black text-white hover:bg-neutral-800"
                    : "bg-neutral-300 text-neutral-500 cursor-not-allowed"
                }`}
              >
                {added ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" />
                    <span>{product.isDropActive ? "Secure 101 Allocation" : "Sold Out / Coming Soon"}</span>
                  </>
                )}
              </button>

              {/* Loyalty Reward Callout */}
              <div className="flex items-center gap-2 text-[11px] text-neutral-600 justify-center">
                <Star className="h-3 w-3 fill-amber-400 text-amber-500" />
                <span>Earn {Math.round(product.price)} Selfmade Stars with this purchase</span>
              </div>
            </div>

            {/* Garment Details & Accordion */}
            <div className="border-t border-neutral-200 pt-6 space-y-4 text-xs text-neutral-600">
              <div>
                <h3 className="font-bold uppercase tracking-wider text-black mb-1.5">
                  Garment & Fabrication
                </h3>
                <p className="leading-relaxed">{product.description}</p>
              </div>

              <div className="pt-2 border-t border-neutral-100 space-y-2">
                <div className="flex items-center gap-2 text-neutral-700">
                  <Truck className="h-4 w-4 text-black" />
                  <span>Dispatched from London with signature tracking</span>
                </div>
                <div className="flex items-center gap-2 text-neutral-700">
                  <ShieldCheck className="h-4 w-4 text-black" />
                  <span>101 numbered authenticity label attached</span>
                </div>
                <div className="flex items-center gap-2 text-neutral-700">
                  <RefreshCw className="h-4 w-4 text-black" />
                  <span>14-day UK return and size exchange protection</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
