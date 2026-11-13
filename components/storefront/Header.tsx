"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ShoppingBag, Menu, X, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";

export function Header() {
  const { totalCount, toggleCart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-200 ${
          scrolled
            ? "border-b border-black/10 bg-white/95 backdrop-blur-md"
            : "bg-white border-b border-transparent"
        }`}
      >
        {/* Top Drop Announcement Bar */}
        <div className="w-full bg-black py-1.5 px-4 text-center text-[10px] md:text-xs font-medium tracking-widest text-white uppercase flex items-center justify-center gap-2">
          <span>Drop 01: Only 101 Pieces Ever Made • Never Restocked</span>
          <span className="hidden sm:inline opacity-60">|</span>
          <span className="hidden sm:inline text-neutral-300">Worldwide Express Shipping Available</span>
        </div>

        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Mobile Hamburger Button */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 text-black hover:text-neutral-600 transition-colors"
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6 stroke-[1.5]" />
            </button>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-8 text-xs font-medium tracking-widest uppercase text-neutral-800">
            <Link href="/" className="hover:text-black transition-colors">
              Home
            </Link>
            <Link href="/shop" className="hover:text-black transition-colors">
              The Drops (101)
            </Link>
            <Link href="/services" className="hover:text-black transition-colors">
              1:1 Consultations
            </Link>
            <Link href="/about" className="hover:text-black transition-colors">
              The Manifesto
            </Link>
          </nav>

          {/* Brand Logo (Clean, High-Fashion Typographic Mark - No Umbrella Icon) */}
          <div className="flex items-center">
            <Link href="/" className="flex flex-col items-center group">
              <span className="text-xl md:text-2xl font-black tracking-tighter text-black uppercase font-sans">
                SELFMADE
              </span>
              <span className="text-[8px] font-semibold tracking-[0.25em] text-neutral-500 uppercase -mt-1 group-hover:text-black transition-colors">
                101 LIMITED
              </span>
            </Link>
          </div>

          {/* Right Action: Cart Drawer Trigger */}
          <div className="flex items-center space-x-4">
            <button
              onClick={toggleCart}
              className="group relative flex items-center gap-2 py-2 px-3 text-black transition-all"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="h-5 w-5 stroke-[1.5] group-hover:scale-105 transition-transform" />
              <span className="hidden sm:inline text-xs font-semibold uppercase tracking-wider">
                Bag
              </span>
              {totalCount > 0 && (
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-black text-[9px] font-bold text-white">
                  {totalCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-over Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />

          <div className="relative flex w-full max-w-xs flex-col bg-white p-6 shadow-2xl">
            {/* Header in Drawer */}
            <div className="flex items-center justify-between pb-6 border-b border-neutral-100">
              <span className="text-lg font-black tracking-tighter uppercase text-black">
                SELFMADE
              </span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-neutral-500 hover:text-black"
                aria-label="Close menu"
              >
                <X className="h-6 w-6 stroke-[1.5]" />
              </button>
            </div>

            {/* Links */}
            <div className="mt-8 flex flex-col space-y-6 text-sm font-semibold tracking-wider uppercase text-black">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:translate-x-1 transition-transform"
              >
                Home
              </Link>
              <Link
                href="/shop"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:translate-x-1 transition-transform flex items-center justify-between"
              >
                <span>The 101 Drops</span>
                <span className="text-[10px] px-2 py-0.5 bg-black text-white rounded">Active</span>
              </Link>
              <Link
                href="/services"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:translate-x-1 transition-transform"
              >
                1:1 Consultations
              </Link>
              <Link
                href="/about"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:translate-x-1 transition-transform"
              >
                The Story & Manifesto
              </Link>
            </div>

            {/* Bottom Scarcity Reminder */}
            <div className="mt-auto pt-6 border-t border-neutral-100">
              <p className="text-[11px] leading-relaxed text-neutral-500">
                “There’s only ever 101 pieces made. We do not restock.”
              </p>
              <div className="mt-4">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    toggleCart();
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-black py-3 text-xs font-semibold uppercase tracking-wider text-white"
                >
                  <ShoppingBag className="h-4 w-4" />
                  View Bag ({totalCount})
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
