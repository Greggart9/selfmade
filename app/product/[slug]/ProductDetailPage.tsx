"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Check,
  Truck,
  RefreshCw,
  ShieldCheck,
  Star,
  X,
  Ruler,
} from "lucide-react";
import { Product } from "@/types/product";
import { FEATURED_PRODUCTS } from "@/lib/data/products";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { ProductCard } from "@/components/ui/ProductCard";

const COLOR_HEX_MAP: Record<string, string> = {
  black: "#0F0F12",
  charcoal: "#2B2B30",
  camel: "#B08D63",
  oxblood: "#5A1A14",
  stone: "#C9BFAE",
  sand: "#D8CBB7",
  cream: "#F4F0E8",
  ivory: "#F8F5EE",
  white: "#FFFFFF",
  navy: "#1B2432",
  olive: "#484E3C",
  sage: "#8A9A86",
  espresso: "#3D2B1F",
  grey: "#71717A",
  gray: "#71717A",
};

export function ProductDetailPage({ product: propProduct }: { product?: Product }) {
  const product = propProduct || FEATURED_PRODUCTS[0];
  const router = useRouter();
  const { addItem, openCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  // Color & Size selection states (initially unselected as required)
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [quantity, setQuantity] = useState<number>(1);
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [openAccordion, setOpenAccordion] = useState<string | null>("materials");
  const [added, setAdded] = useState<boolean>(false);
  const [showSizeGuide, setShowSizeGuide] = useState<boolean>(false);
  const [sizeUnit, setSizeUnit] = useState<"in" | "cm">("in");

  // Gallery images setup (up to 6 images; 1st = main card image, 2nd = card hover image)
  const primary = product.images?.primary || product.image || "/assets/asset6.jpg";
  const secondary = product.images?.secondary || product.hoverImage || primary;
  const rawGallery = product.images?.gallery || [];

  const galleryImages: string[] = [primary];
  if (secondary && secondary !== primary) {
    galleryImages.push(secondary);
  }
  rawGallery.forEach((img) => {
    if (img && !galleryImages.includes(img) && galleryImages.length < 6) {
      galleryImages.push(img);
    }
  });
  if (galleryImages.length === 1 && secondary) {
    galleryImages.push(secondary);
  }

  // Color options
  const colorOptions =
    product.colors && product.colors.length > 0
      ? product.colors
      : product.colorways && product.colorways.length > 0
      ? product.colorways.map((name) => ({
          name,
          hex: COLOR_HEX_MAP[name.toLowerCase()] || "#2B2B30",
        }))
      : [{ name: "Standard", hex: "#171717" }];

  // Size options
  const sizeOptions =
    product.sizes && product.sizes.length > 0 ? product.sizes : ["One Size"];

  // Stock & Sold-out calculation
  const remainingCount = product.remaining ?? product.stockRemaining;
  const isSoldOut =
    product.isSoldOut || (remainingCount === 0 && !product.isDropActive);

  // Strict Validation Rules:
  // If user did not select anything -> "Select a color first"
  // If user selected color but not size -> "Select a size first"
  // When both selected -> "Add to Bag" & "Buy Now — Secure Checkout" active
  let topButtonLabel = "Add to Bag";
  let topButtonDisabled = false;
  let bottomButtonDisabled = false;

  if (isSoldOut) {
    topButtonLabel = "Sold Out / Depleted";
    topButtonDisabled = true;
    bottomButtonDisabled = true;
  } else if (!selectedColor) {
    topButtonLabel = "Select a color first";
    topButtonDisabled = true;
    bottomButtonDisabled = true;
  } else if (!selectedSize) {
    topButtonLabel = "Select a size first";
    topButtonDisabled = true;
    bottomButtonDisabled = true;
  } else {
    topButtonLabel = added ? "Added to Bag" : "Add to Bag";
    topButtonDisabled = false;
    bottomButtonDisabled = false;
  }

  const handlePrevImage = () => {
    setActiveIdx((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  const handleNextImage = () => {
    setActiveIdx((prev) => (prev + 1) % galleryImages.length);
  };

  const handleAddToCart = () => {
    if (topButtonDisabled || isSoldOut) return;
    addItem(product, selectedSize, selectedColor, quantity, false);
    setAdded(true);
    openCart();
    setTimeout(() => setAdded(false), 2200);
  };

  const handleBuyNow = () => {
    if (bottomButtonDisabled || isSoldOut) return;
    addItem(product, selectedSize, selectedColor, quantity, false);
    router.push("/cart");
  };

  const wishlisted = isWishlisted(product.id);
  const relatedProducts = FEATURED_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="min-h-screen bg-white text-neutral-900 pt-36 sm:pt-44 lg:pt-48 pb-24">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* ======================================================
            BREADCRUMBS
           ====================================================== */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-neutral-500 mb-8 sm:mb-10">
          <Link href="/shop" className="hover:text-neutral-950 transition-colors">
            Shop
          </Link>
          <span className="text-neutral-300">/</span>
          <Link
            href={`/shop?category=${encodeURIComponent(product.category)}`}
            className="hover:text-neutral-950 transition-colors capitalize"
          >
            {product.category}
          </Link>
        </nav>

        {/* ======================================================
            MAIN TOP SECTION: GALLERY (LEFT) + DETAILS (RIGHT)
           ====================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* ======================================================
              LEFT COLUMN: HERO IMAGE STAGE + ARROWS + DOTS + THUMBNAILS
             ====================================================== */}
          <div className="lg:col-span-7 flex flex-col space-y-4">
            {/* Main Image Frame with Arrows */}
            <div className="relative aspect-[4/5] sm:aspect-[1/1] w-full rounded-3xl overflow-hidden bg-[#f7f6f2] border border-neutral-200/70 shadow-sm flex items-center justify-center group">
              <img
                src={galleryImages[activeIdx] || primary}
                alt={product.images?.alt || product.name || product.title}
                className="w-full h-full object-cover transition-all duration-500 select-none"
                draggable={false}
              />

              {isSoldOut && (
                <div className="absolute top-4 right-4 z-10">
                  <span className="px-3 py-1 rounded-full bg-neutral-900/90 text-white text-[9px] font-mono font-bold tracking-wider shadow-sm">
                    SOLD OUT
                  </span>
                </div>
              )}

              {/* Navigation Arrows (< and >) */}
              {galleryImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevImage}
                    aria-label="Previous image"
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-neutral-800 shadow-md flex items-center justify-center transition-all cursor-pointer opacity-90 hover:opacity-100 hover:scale-105 active:scale-95"
                  >
                    <ChevronLeft className="w-5 h-5 text-neutral-800" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextImage}
                    aria-label="Next image"
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-neutral-800 shadow-md flex items-center justify-center transition-all cursor-pointer opacity-90 hover:opacity-100 hover:scale-105 active:scale-95"
                  >
                    <ChevronRight className="w-5 h-5 text-neutral-800" />
                  </button>
                </>
              )}
            </div>

            {/* Pagination Dots */}
            {galleryImages.length > 1 && (
              <div className="flex items-center justify-center gap-1.5 py-1">
                {galleryImages.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveIdx(i)}
                    aria-label={`Go to slide ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      activeIdx === i
                        ? "w-6 bg-neutral-900"
                        : "w-1.5 bg-neutral-300 hover:bg-neutral-400"
                    }`}
                  />
                ))}
              </div>
            )}

            {/* Thumbnails Row */}
            {galleryImages.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto scrollbar-none py-1">
                {galleryImages.map((img, i) => {
                  const isActive = activeIdx === i;
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setActiveIdx(i)}
                      className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border-2 transition-all cursor-pointer shrink-0 ${
                        isActive
                          ? "border-neutral-900 ring-2 ring-neutral-900/10 shadow-sm"
                          : "border-neutral-200/80 opacity-60 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${product.name} thumb ${i + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* ======================================================
              RIGHT COLUMN: EDITORIAL DETAILS + OPTIONS + ACTIONS
             ====================================================== */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            {/* Category / Title / Price / Ratings */}
            <div className="space-y-2">
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500 font-semibold">
                {product.category}
              </span>

              <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-950 font-display">
                {product.name || product.title}
              </h1>

              {/* Price & Star Rating */}
              <div className="flex items-center justify-between pt-1">
                <span className="text-2xl sm:text-3xl font-extrabold text-neutral-950">
                  {product.priceFormatted || `£${product.price}`}
                </span>

                <div className="flex items-center gap-1.5 text-xs text-neutral-600">
                  <div className="flex items-center text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="font-semibold text-neutral-900">4.9</span>
                  <span className="text-neutral-400">· 143 reviews</span>
                </div>
              </div>

              {/* Short Description */}
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed pt-2">
                {product.description}
              </p>
            </div>

            {/* ======================================================
                COLOR SELECTION (CIRCLES DISPLAYING COLOR SWATCH)
               ====================================================== */}
            <div className="space-y-2.5 pt-2 border-t border-neutral-200/80">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-semibold text-neutral-900">Color:</span>
                <span className="text-neutral-600 font-medium">
                  {selectedColor || "Select a color"}
                </span>
              </div>

              <div className="flex items-center gap-3">
                {colorOptions.map((col) => {
                  const isSelected = selectedColor === col.name;
                  return (
                    <button
                      key={col.name}
                      type="button"
                      onClick={() => setSelectedColor(col.name)}
                      aria-label={`Select color ${col.name}`}
                      className={`relative w-8 h-8 rounded-full transition-all cursor-pointer flex items-center justify-center p-0.5 ${
                        isSelected
                          ? "ring-2 ring-neutral-950 ring-offset-2 scale-105"
                          : "ring-1 ring-neutral-300 hover:ring-neutral-400"
                      }`}
                    >
                      <span
                        className="w-full h-full rounded-full border border-black/10 shadow-inner"
                        style={{ backgroundColor: col.hex }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ======================================================
                SIZE SELECTION (CIRCLES DISPLAYING S, M, L, XL)
               ====================================================== */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-neutral-900">Size:</span>
                  <span className="text-neutral-600 font-medium">
                    {selectedSize || "Select a size"}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowSizeGuide(true)}
                  className="text-neutral-500 text-[11px] underline cursor-pointer hover:text-neutral-950 font-medium inline-flex items-center gap-1 transition-colors"
                >
                  <Ruler className="w-3 h-3 text-[var(--color-brand-primary)]" />
                  Size Guide
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {sizeOptions.map((sz) => {
                  const isSelected = selectedSize === sz;
                  const isCompact = sz.length <= 2;
                  return (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      className={`transition-all cursor-pointer font-semibold text-xs flex items-center justify-center ${
                        isCompact
                          ? "w-9 h-9 rounded-full"
                          : "h-9 px-4 rounded-full"
                      } ${
                        isSelected
                          ? "bg-neutral-900 text-white shadow-sm ring-2 ring-neutral-900 ring-offset-2"
                          : "bg-white border border-neutral-300 text-neutral-800 hover:border-neutral-500"
                      }`}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ======================================================
                ACTIONS & BUYING CONTROLS (STRICT VALIDATION)
               ====================================================== */}
            <div className="space-y-3 pt-2">
              {/* Row 1: Quantity counter + Primary Action Button */}
              <div className="flex items-center gap-3">
                {/* Quantity */}
                <div className="flex items-center border border-neutral-300 rounded-xl overflow-hidden h-12 bg-white shrink-0">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-3.5 py-2 text-neutral-600 hover:text-neutral-950 text-sm font-semibold transition-colors cursor-pointer"
                  >
                    -
                  </button>
                  <span className="w-8 text-center font-semibold text-xs text-neutral-900 select-none">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    className="px-3.5 py-2 text-neutral-600 hover:text-neutral-950 text-sm font-semibold transition-colors cursor-pointer"
                  >
                    +
                  </button>
                </div>

                {/* Primary Button (Select color / Select size / Add to Bag) */}
                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={topButtonDisabled}
                  className={`flex-1 h-12 rounded-xl text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    topButtonDisabled
                      ? "bg-neutral-100 text-neutral-400 border border-neutral-200/80 cursor-not-allowed"
                      : "bg-neutral-900 text-white hover:bg-neutral-800 shadow-sm active:scale-[0.99]"
                  }`}
                >
                  {added ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span>Added to Bag</span>
                    </>
                  ) : (
                    <span>{topButtonLabel}</span>
                  )}
                </button>
              </div>

              {/* Row 2: Buy Now — Secure Checkout */}
              <button
                type="button"
                onClick={handleBuyNow}
                disabled={bottomButtonDisabled}
                className={`w-full h-12 rounded-xl text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  bottomButtonDisabled
                    ? "bg-[#f4efe8]/70 text-neutral-400 border border-neutral-200/60 cursor-not-allowed"
                    : "bg-[var(--color-brand-primary)] text-[var(--color-text-light)] hover:bg-[var(--color-brand-secondary)] shadow-md active:scale-[0.99]"
                }`}
              >
                <span>Buy now — secure checkout</span>
              </button>

              {/* Save for later / Wishlist */}
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-medium text-neutral-600 hover:text-neutral-950 transition-colors cursor-pointer"
              >
                <Heart
                  className={`w-4 h-4 transition-colors ${
                    wishlisted ? "fill-[var(--color-brand-primary)] text-[var(--color-brand-primary)]" : "text-neutral-600"
                  }`}
                />
                <span>{wishlisted ? "Saved to Wishlist" : "Save for later"}</span>
              </button>
            </div>

            {/* ======================================================
                VALUE PROPOSITIONS
               ====================================================== */}
            <div className="space-y-2.5 pt-4 border-t border-neutral-200/80 text-xs text-neutral-600">
              <div className="flex items-center gap-2.5">
                <Truck className="w-4 h-4 text-neutral-800 shrink-0" />
                <span>Complimentary tracked UK delivery over £100</span>
              </div>
              <div className="flex items-center gap-2.5">
                <RefreshCw className="w-4 h-4 text-neutral-800 shrink-0" />
                <span>30-day complimentary returns</span>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-neutral-800 shrink-0" />
                <span>Individually numbered London Atelier archival piece</span>
              </div>
            </div>

            {/* ======================================================
                ACCORDIONS (MATERIALS, CARE, DELIVERY & RETURNS)
               ====================================================== */}
            <div className="border-t border-neutral-200/80 pt-2 divide-y divide-neutral-200/80">
              {/* Materials */}
              <div className="py-3.5">
                <button
                  type="button"
                  onClick={() =>
                    setOpenAccordion(openAccordion === "materials" ? null : "materials")
                  }
                  className="w-full flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-neutral-900 cursor-pointer"
                >
                  <span>Materials</span>
                  <span className="text-neutral-500 text-base">
                    {openAccordion === "materials" ? "−" : "+"}
                  </span>
                </button>
                {openAccordion === "materials" && (
                  <p className="pt-2 text-xs text-neutral-600 leading-relaxed font-normal">
                    {product.material ||
                      product.specification ||
                      "Solid Italian double-faced virgin wool, cupro lining, natural horn buttons."}
                  </p>
                )}
              </div>

              {/* Care instructions */}
              <div className="py-3.5">
                <button
                  type="button"
                  onClick={() =>
                    setOpenAccordion(openAccordion === "care" ? null : "care")
                  }
                  className="w-full flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-neutral-900 cursor-pointer"
                >
                  <span>Care instructions</span>
                  <span className="text-neutral-500 text-base">
                    {openAccordion === "care" ? "−" : "+"}
                  </span>
                </button>
                {openAccordion === "care" && (
                  <p className="pt-2 text-xs text-neutral-600 leading-relaxed font-normal">
                    {product.careInstructions ||
                      "Specialist dry clean only. Warm steam iron on reverse. Store on wide wooden hanger."}
                  </p>
                )}
              </div>

              {/* Delivery & returns */}
              <div className="py-3.5">
                <button
                  type="button"
                  onClick={() =>
                    setOpenAccordion(openAccordion === "delivery" ? null : "delivery")
                  }
                  className="w-full flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-neutral-900 cursor-pointer"
                >
                  <span>Delivery & returns</span>
                  <span className="text-neutral-500 text-base">
                    {openAccordion === "delivery" ? "−" : "+"}
                  </span>
                </button>
                {openAccordion === "delivery" && (
                  <p className="pt-2 text-xs text-neutral-600 leading-relaxed font-normal">
                    {product.deliveryReturns ||
                      "Complimentary tracked UK delivery over £100. 14-day London atelier size exchange and returns."}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ======================================================
          MIDDLE SPECIFICATIONS CONTAINER (ABOUT THIS PIECE + SPEC)
          Full to the sides, with generous space top and bottom
         ====================================================== */}
      <section className="w-full px-2 sm:px-4 lg:px-6 my-20 sm:my-28 lg:my-32">
        <div className="w-full rounded-[28px] sm:rounded-[36px] lg:rounded-[44px] bg-[#f7f6f2] px-6 sm:px-12 lg:px-20 py-16 sm:py-24 lg:py-28 border border-neutral-200/60 shadow-sm">
          <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20">
            {/* Left Column: About this piece */}
            <div className="lg:col-span-6 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                About this piece
              </h3>
              <p className="text-sm sm:text-base text-neutral-800 leading-relaxed font-normal">
                {product.description}
              </p>
            </div>

            {/* Right Column: Specification */}
            <div className="lg:col-span-6 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                Specification
              </h3>
              <div className="divide-y divide-neutral-200/70 border-t border-b border-neutral-200/70 text-xs sm:text-sm">
                <div className="py-4 grid grid-cols-3 gap-4">
                  <span className="text-neutral-500 font-medium">Material</span>
                  <span className="col-span-2 text-neutral-900 font-medium leading-relaxed">
                    {product.material || "Solid Italian double-faced virgin wool, cupro lining"}
                  </span>
                </div>
                <div className="py-4 grid grid-cols-3 gap-4">
                  <span className="text-neutral-500 font-medium">Category</span>
                  <span className="col-span-2 text-neutral-900 font-medium">
                    {product.category}
                  </span>
                </div>
                <div className="py-4 grid grid-cols-3 gap-4">
                  <span className="text-neutral-500 font-medium">Made In</span>
                  <span className="col-span-2 text-neutral-900 font-medium">
                    {product.madeIn || "London Atelier, UK"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================
          BOTTOM SECTION: YOU MAY ALSO LIKE (4 PRODUCTS)
         ====================================================== */}
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 pt-6">
        <h2 className="text-2xl font-bold tracking-tight text-neutral-950 mb-8 font-display">
          You may also like
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {relatedProducts.map((p, idx) => (
            <ProductCard key={p.id} product={p} index={idx} />
          ))}
        </div>
      </div>

      {/* ======================================================
          SIZE & FIT GUIDE MODAL
         ====================================================== */}
      <AnimatePresence>
        {showSizeGuide && (
          <div
            role="dialog"
            aria-modal="true"
            onClick={(e) => {
              if (e.target === e.currentTarget) setShowSizeGuide(false);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-md animate-fade-in"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.22 }}
              className="relative w-full max-w-xl max-h-[90vh] bg-white rounded-3xl overflow-hidden shadow-2xl border border-neutral-200 flex flex-col"
            >
              {/* Modal Header */}
              <div className="p-6 border-b border-neutral-200 flex items-center justify-between shrink-0 bg-white">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] font-bold tracking-widest uppercase px-2.5 py-0.5 rounded-full bg-[var(--color-brand-primary)]/10 text-[var(--color-brand-primary)]">
                      Atelier Sizing
                    </span>
                    <span className="text-xs text-neutral-400 font-mono">
                      Edition 101
                    </span>
                  </div>
                  <h3 className="mt-2 text-xl sm:text-2xl font-bold font-display text-neutral-950 tracking-tight">
                    Size &amp; Fit Guide
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setShowSizeGuide(false)}
                  className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-600 hover:text-neutral-950 transition-colors cursor-pointer"
                  aria-label="Close size guide"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Scrollable Body */}
              <div className="p-6 sm:p-7 overflow-y-auto space-y-6">
                {/* Unit Switcher */}
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-neutral-900">
                    Measurement Units:
                  </p>
                  <div className="flex items-center p-0.5 rounded-full bg-neutral-100 border border-neutral-200 text-xs">
                    <button
                      type="button"
                      onClick={() => setSizeUnit("in")}
                      className={`px-3 py-1 rounded-full font-mono font-bold transition-all cursor-pointer ${
                        sizeUnit === "in"
                          ? "bg-white text-neutral-950 shadow-xs"
                          : "text-neutral-500 hover:text-neutral-900"
                      }`}
                    >
                      Inches (in)
                    </button>
                    <button
                      type="button"
                      onClick={() => setSizeUnit("cm")}
                      className={`px-3 py-1 rounded-full font-mono font-bold transition-all cursor-pointer ${
                        sizeUnit === "cm"
                          ? "bg-white text-neutral-950 shadow-xs"
                          : "text-neutral-500 hover:text-neutral-900"
                      }`}
                    >
                      Centimeters (cm)
                    </button>
                  </div>
                </div>

                {/* Sizing Table */}
                <div className="overflow-x-auto rounded-2xl border border-neutral-200 bg-neutral-50/50">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-neutral-200 bg-neutral-100/70 text-neutral-600 font-mono text-[10px] uppercase tracking-wider">
                        <th className="py-3 px-4 font-bold text-neutral-900">Size</th>
                        <th className="py-3 px-4">Chest</th>
                        <th className="py-3 px-4">Length</th>
                        <th className="py-3 px-4">Shoulder</th>
                        <th className="py-3 px-4">Sleeve</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-200/70 text-neutral-800 font-medium">
                      {[
                        { size: "S", chestIn: '42"', chestCm: "106 cm", lengthIn: '28"', lengthCm: "71 cm", shoulderIn: '20"', shoulderCm: "51 cm", sleeveIn: '24"', sleeveCm: "61 cm" },
                        { size: "M", chestIn: '44"', chestCm: "112 cm", lengthIn: '29"', lengthCm: "74 cm", shoulderIn: '21"', shoulderCm: "53 cm", sleeveIn: '24.5"', sleeveCm: "62 cm" },
                        { size: "L", chestIn: '46"', chestCm: "117 cm", lengthIn: '30"', lengthCm: "76 cm", shoulderIn: '22"', shoulderCm: "56 cm", sleeveIn: '25"', sleeveCm: "64 cm" },
                        { size: "XL", chestIn: '48"', chestCm: "122 cm", lengthIn: '31"', lengthCm: "79 cm", shoulderIn: '23"', shoulderCm: "58 cm", sleeveIn: '25.5"', sleeveCm: "65 cm" },
                        { size: "XXL", chestIn: '50"', chestCm: "127 cm", lengthIn: '32"', lengthCm: "81 cm", shoulderIn: '24"', shoulderCm: "61 cm", sleeveIn: '26"', sleeveCm: "66 cm" },
                      ].map((row) => (
                        <tr
                          key={row.size}
                          onClick={() => {
                            setSelectedSize(row.size);
                            setShowSizeGuide(false);
                          }}
                          className={`hover:bg-neutral-100/80 transition-colors cursor-pointer ${
                            selectedSize === row.size ? "bg-[var(--color-brand-primary)]/10 font-bold" : ""
                          }`}
                        >
                          <td className="py-3 px-4 font-bold text-neutral-950 flex items-center gap-1.5">
                            {row.size}
                            {selectedSize === row.size && (
                              <Check className="w-3 h-3 text-[var(--color-brand-primary)]" />
                            )}
                          </td>
                          <td className="py-3 px-4">{sizeUnit === "in" ? row.chestIn : row.chestCm}</td>
                          <td className="py-3 px-4">{sizeUnit === "in" ? row.lengthIn : row.lengthCm}</td>
                          <td className="py-3 px-4">{sizeUnit === "in" ? row.shoulderIn : row.shoulderCm}</td>
                          <td className="py-3 px-4">{sizeUnit === "in" ? row.sleeveIn : row.sleeveCm}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Silhouette & Fit Guidance */}
                <div className="rounded-2xl bg-neutral-100/70 p-4 space-y-2 border border-neutral-200/80">
                  <p className="text-xs font-bold text-neutral-900 uppercase font-mono tracking-wider">
                    Silhouette &amp; Fit Notes
                  </p>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    All Selfmade garments are cut with an intentional dropped shoulder and relaxed boxy drape. 
                    Crafted from bespoke 480GSM loopback fleece that holds its architectural drape over time.
                  </p>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    <strong>Recommendation:</strong> Order your true size for the intended streetwear oversized look. 
                    If you prefer a closer, classic tailored fit, we suggest sizing down one size.
                  </p>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-4 sm:p-5 border-t border-neutral-200 bg-neutral-50 flex items-center justify-between text-xs">
                <span className="text-neutral-500 font-mono text-[11px]">
                  Click any row to select size
                </span>
                <button
                  type="button"
                  onClick={() => setShowSizeGuide(false)}
                  className="px-5 py-2 rounded-full bg-neutral-950 text-white font-bold text-xs uppercase tracking-wider hover:bg-[var(--color-brand-primary)] transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export const ProductDetailClient = ProductDetailPage;
export default ProductDetailPage;
