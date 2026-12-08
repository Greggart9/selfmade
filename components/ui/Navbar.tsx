"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

export const TICKER_ITEMS = [
  "Free shipping on orders over £100",
  "Earn Star points on every order",
  "Strictly 101 numbered pieces per edition • No restocks",
  "Complimentary numbered packaging on all drops",
  "Earn Star points on every order",
  "Free shipping on orders over £100",
];

export function Navbar() {
  const pathname = usePathname();
  const { totalCount, toggleCart } = useCart();
  const { wishlistCount } = useWishlist();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Scroll behavior: hide when scrolling down, reappear when reversing up
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY;

      // When near the top, keep navbar visible
      if (currentScrollY < 60) {
        setIsVisible(true);
      } else if (delta > 6) {
        // Scrolling down -> fade and hide
        setIsVisible(false);
        setMobileMenuOpen(false);
      } else if (delta < -6) {
        // Reversing scroll up -> bring navbar back smoothly
        setIsVisible(true);
      }

      setIsScrolled(currentScrollY > 20);
      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // On Home page top, transparent with white text over the red hero section
  const isHomeHero = pathname === "/" && !isScrolled;

  return (
    <header
      className={`fixed left-0 top-0 z-40 w-full transition-all duration-300 ease-in-out ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "-translate-y-full opacity-0 pointer-events-none"
      } ${
        isHomeHero
          ? "bg-transparent text-white border-b border-transparent"
          : "bg-white/45 backdrop-blur-md border-b border-neutral-200/50 text-neutral-900 shadow-xs"
      }`}
    >
      {/* Self-contained Keyframe Animation for Guaranteed 60fps Marquee */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes selfmadeMarquee {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        .selfmade-ticker-track {
          display: flex;
          width: max-content;
          animation: selfmadeMarquee 46s linear infinite;
          will-change: transform;
        }
        .selfmade-ticker-container:hover .selfmade-ticker-track {
          animation-play-state: paused !important;
        }
      `,
        }}
      />

      {/* Top Moving Notification Ticker (Pauses on Hover) */}
      <div
        className={`selfmade-ticker-container relative w-full overflow-hidden transition-colors duration-300 h-7 sm:h-8 flex items-center select-none cursor-pointer ${
          isHomeHero ? "bg-[var(--color-brand-primary)] text-white" : "bg-neutral-950 text-white"
        }`}
      >
        <div className="selfmade-ticker-track shrink-0">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <div
              key={idx}
              className="flex items-center space-x-6 sm:space-x-8 px-4 sm:px-6"
            >
              <span className="text-[9px] sm:text-[10px] font-medium tracking-[0.2em] uppercase text-white/90 hover:text-white transition-colors whitespace-nowrap">
                {item}
              </span>
              {/* Star Icon Separator */}
              <svg
                className={`w-2 h-2 fill-current shrink-0 opacity-90 ${
                  isHomeHero ? "text-white" : "text-[var(--color-brand-primary)]"
                }`}
                viewBox="0 0 24 24"
              >
                <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
              </svg>
            </div>
          ))}
        </div>
      </div>

      <nav className="flex md:grid md:grid-cols-3 h-16 sm:h-20 w-full items-center justify-between px-[5.5%]">
        {/* Left Navigation Links (Desktop) */}
        <div className="hidden items-center gap-5 lg:gap-7 md:flex">
          {[
            { label: "SHOP", href: "/shop" },
            { label: "ABOUT", href: "/about" },
            { label: "SERVICES", href: "/services" },
            { label: "JOURNAL", href: "/journal" },
          ].map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`text-[10px] font-semibold tracking-widest transition-opacity hover:opacity-100 ${
                  isHomeHero
                    ? isActive
                      ? "text-white font-bold opacity-100 border-b-2 border-white pb-0.5"
                      : "text-white/85 opacity-85 hover:text-white"
                    : isActive
                    ? "text-neutral-950 font-bold opacity-100 border-b-2 border-neutral-950 pb-0.5"
                    : "text-neutral-600 opacity-80 hover:text-neutral-950"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* Brand Name: Left-aligned on mobile, centered on desktop */}
        <div
          className={`font-black tracking-tighter text-xl text-left md:text-center transition-colors ${
            isHomeHero ? "text-white" : "text-neutral-950"
          }`}
        >
          <Link href="/" className="hover:opacity-90 transition-opacity tracking-tight">
            SELFMADE
          </Link>
        </div>

        {/* Right Actions: Pushed cleanly to the right side on both mobile & desktop */}
        <div
          className={`flex items-center justify-end gap-3 sm:gap-4 transition-colors shrink-0 ${
            isHomeHero ? "text-white" : "text-neutral-900"
          }`}
        >
          {/* Wishlist Heart */}
          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="relative hover:opacity-75 transition-opacity p-1.5"
          >
            <svg
              className="h-[18px] w-[18px]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 h-4 min-w-[16px] px-1 rounded-full bg-[var(--color-brand-primary)] text-white text-[8px] font-extrabold flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* Shopping Bag */}
          <button
            type="button"
            onClick={toggleCart}
            aria-label="Shopping bag"
            className="relative hover:opacity-75 transition-opacity p-1.5 cursor-pointer"
          >
            <svg
              className="h-[18px] w-[18px]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <path d="M5 8h14l-1 12H6L5 8Z" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" />
            </svg>
            {totalCount > 0 && (
              <span
                className={`absolute -top-0.5 -right-0.5 h-4 min-w-[16px] px-1 rounded-full text-[8px] font-black flex items-center justify-center shadow-xs ${
                  isHomeHero ? "bg-white text-neutral-950" : "bg-neutral-950 text-white"
                }`}
              >
                {totalCount}
              </span>
            )}
          </button>

          {/* Account */}
          <Link
            href="/admin"
            aria-label="Account"
            className="hover:opacity-75 transition-opacity p-1.5 hidden sm:block"
          >
            <svg
              className="h-[18px] w-[18px]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <circle cx="12" cy="12" r="9" />
              <circle cx="12" cy="9" r="3" />
              <path d="M6.5 18a6 6 0 0 1 11 0" />
            </svg>
          </Link>

          {/* Menu Button for Mobile */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            className="md:hidden hover:opacity-75 transition-opacity p-1.5 cursor-pointer"
          >
            <svg
              className="h-[18px] w-[18px]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/98 backdrop-blur-xl px-[5.5%] py-5 border-b border-neutral-200 flex flex-col gap-3.5 shadow-xl text-neutral-950">
          {[
            { label: "HOME", href: "/" },
            { label: "SHOP DROPS", href: "/shop" },
            { label: "ABOUT", href: "/about" },
            { label: "SERVICES", href: "/services" },
            { label: "JOURNAL", href: "/journal" },
            { label: "WISHLIST", href: "/wishlist" },
            { label: "ACCOUNT", href: "/admin" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs font-bold tracking-widest text-neutral-800 hover:text-black py-1 flex items-center justify-between border-b border-neutral-100 last:border-none"
            >
              <span>{item.label}</span>
              <span className="text-[10px] text-neutral-400">→</span>
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}

export default Navbar;
