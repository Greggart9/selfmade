
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, ArrowUpRight } from "lucide-react";
import { LiquidCarveButton } from "@/components/ui/LiquidCarveButton";

const footerLinks = {
  Shop: [
    { label: "All Products", href: "/shop" },
    { label: "New Arrivals", href: "/shop" },
    { label: "Outerwear", href: "/shop" },
    { label: "Knitwear", href: "/shop" },
    { label: "Accessories", href: "/shop" },
  ],
  Studio: [
    { label: "Our Story", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "The Journal", href: "/about" },
    { label: "Referral Club", href: "/#referral" },
  ],
  Help: [
    { label: "Contact Us", href: "/contact" },
    { label: "FAQ", href: "/about" },
    { label: "Shipping & Returns", href: "/about" },
    { label: "Size Guide", href: "/about" },
  ],
};

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
  };

  return (
    <div className="w-full px-4 sm:px-6 py-6 bg-white">
      <footer className="relative w-full overflow-hidden text-neutral-950 rounded-2xl border border-neutral-200/80 shadow-md">
        {/* Background Image: Full Opacity & Fully Visible */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <img
            src="/assets/asset6.jpg"
            alt="Selfmade footer backdrop"
            className="h-full w-full object-cover object-center rounded-2xl"
          />
        </div>

        {/* Foreground Content */}
        <div className="relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          {/* Upper Contact / CTA Section */}
          <div className="flex flex-col items-center justify-center pt-24 pb-16 text-center sm:pt-32 sm:pb-24">
            <span className="mb-4 text-[11px] font-mono font-bold tracking-[0.26em] uppercase text-[var(--color-brand-primary)]">
              [ GET IN TOUCH ]
            </span>

            <h2 className="max-w-2xl text-4xl font-bold leading-[1.05] tracking-tight text-neutral-950 sm:text-6xl md:text-7xl lg:text-[76px] font-display">
              See you soon.
            </h2>

            <p className="mt-4 max-w-lg text-sm font-medium leading-relaxed text-neutral-700 sm:text-base">
              London cultural streetwear & limited drops. Have a question about
              an order, custom capsule, or want to collaborate?
            </p>

            {/* Action Pills */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <LiquidCarveButton
                href="/contact"
                className="bg-[var(--color-brand-primary)] text-white rounded-full px-7 py-3 text-xs sm:text-sm font-semibold shadow-md cursor-pointer"
                hoverClassName="bg-neutral-950 text-white"
              >
                <span>Contact us</span>
              </LiquidCarveButton>

              <LiquidCarveButton
                href="/about"
                className="bg-white/80 border border-neutral-300 text-neutral-900 backdrop-blur-md rounded-full px-7 py-3 text-xs sm:text-sm font-semibold shadow-xs cursor-pointer"
                hoverClassName="bg-neutral-950 text-white"
              >
                <span>Our Story</span>
              </LiquidCarveButton>
            </div>
          </div>

          {/* Lower Frosted Glass Footer Card (Translucent & Glassy with Image Showing Through) */}
          <div className="pb-8">
            <div
              className="relative overflow-hidden rounded-2xl border border-white/60 px-6 py-10 shadow-[0_20px_50px_rgba(0,0,0,0.12)] sm:px-10 sm:py-12 lg:px-12 text-neutral-950"
              style={{
                background:
                  "linear-gradient(135deg, rgba(255, 255, 255, 0.45) 0%, rgba(255, 255, 255, 0.25) 100%)",
                backdropFilter: "blur(24px) saturate(160%)",
                WebkitBackdropFilter: "blur(24px) saturate(160%)",
              }}
            >
              {/* Brand & Newsletter + Navigation */}
              <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-8">
                {/* Brand & Newsletter */}
                <div className="max-w-[380px]">
                  <Link
                    href="/"
                    className="inline-block text-2xl font-black tracking-tight text-neutral-950 transition-opacity hover:opacity-80 sm:text-3xl font-display"
                  >
                    SELFMADE
                  </Link>

                  <p className="mt-2.5 text-xs leading-relaxed text-neutral-800 font-medium sm:text-[13px]">
                    Strictly 101 individually numbered pieces per edition. No
                    restocks. Built with intention — worn with purpose.
                  </p>

                  {/* Newsletter */}
                  <div className="mt-7">
                    <span className="mb-1.5 block text-[11px] font-mono font-bold tracking-[0.2em] text-[var(--color-brand-primary)] uppercase">
                      15% OFF YOUR FIRST ORDER
                    </span>

                    <p className="mb-3.5 text-xs leading-relaxed text-neutral-700 font-medium">
                      Join the private Selfmade dispatch for exclusive drop
                      links and private previews.
                    </p>

                    {subscribed ? (
                      <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs text-emerald-800">
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span>
                          You're in! Check your inbox for your 15% code.
                        </span>
                      </div>
                    ) : (
                      <form
                        onSubmit={handleSubscribe}
                        className="flex items-center gap-1.5 rounded-full border border-white/80 bg-white/70 p-1.5 shadow-sm backdrop-blur-md transition-colors focus-within:border-[var(--color-brand-primary)]"
                      >
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                          placeholder="Your email"
                          aria-label="Your email"
                          className="min-w-0 flex-1 bg-transparent px-3 py-1.5 text-xs text-neutral-950 outline-none placeholder:text-neutral-500 font-medium"
                        />

                        <button
                          type="submit"
                          className="shrink-0 rounded-full bg-neutral-950 px-4 py-2 text-xs font-semibold text-white transition-all hover:scale-[1.02] hover:bg-[var(--color-brand-primary)] active:scale-[0.98] cursor-pointer shadow-sm"
                        >
                          Subscribe
                        </button>
                      </form>
                    )}
                  </div>
                </div>

                {/* Navigation Columns */}
                {Object.entries(footerLinks).map(([heading, links]) => (
                  <div key={heading}>
                    <h3 className="mb-4 text-[11px] font-bold tracking-[0.2em] text-black font-extrabold uppercase">
                      {heading}
                    </h3>

                    <ul className="space-y-3">
                      {links.map((link) => (
                        <li key={link.label}>
                          <Link
                            href={link.href}
                            className="group inline-flex items-center gap-1 text-[13px] text-neutral-800 font-medium transition-colors duration-200 hover:text-[var(--color-brand-primary)]"
                          >
                            <span>{link.label}</span>
                            <ArrowUpRight className="-translate-y-0.5 h-3 w-3 opacity-0 transition-all duration-200 group-hover:opacity-100 text-[var(--color-brand-primary)]" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Bottom Row */}
              <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-black/10 pt-6 text-[11px] text-neutral-600 sm:mt-12 sm:flex-row">
                <p>© 2026 Selfmade 101 Ltd. All rights reserved.</p>

                <div className="flex flex-wrap items-center gap-6">
                  <Link
                    href="/about"
                    className="transition-colors hover:text-neutral-950 font-medium"
                  >
                    Privacy
                  </Link>

                  <Link
                    href="/about"
                    className="transition-colors hover:text-neutral-950 font-medium"
                  >
                    Terms
                  </Link>

                  <Link
                    href="/about"
                    className="transition-colors hover:text-neutral-950 font-medium"
                  >
                    Cookies
                  </Link>

                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-neutral-950 font-medium"
                  >
                    Instagram
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Footer;
