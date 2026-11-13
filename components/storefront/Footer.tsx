import React from "react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white text-black">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-1">
            <span className="text-xl font-black tracking-tighter uppercase">
              SELFMADE
            </span>
            <p className="text-xs leading-relaxed text-neutral-600 max-w-xs">
              A London-rooted cultural streetwear house. Strictly 101 individually
              numbered pieces per edition. When it sells out, it enters the archive.
            </p>
            <div className="pt-2 text-[11px] font-semibold tracking-wider text-black">
              LONDON, UNITED KINGDOM
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-black mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-xs text-neutral-600">
              <li>
                <Link href="/shop" className="hover:text-black transition-colors">
                  The Drops (101 Pieces)
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-black transition-colors">
                  1:1 Creative Strategy & Advisory
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-black transition-colors">
                  The 101 Manifesto
                </Link>
              </li>
              <li>
                <Link href="#stars" className="hover:text-black transition-colors">
                  Selfmade Stars Loyalty
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care & Policies */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-black mb-4">
              Client Service
            </h3>
            <ul className="space-y-2.5 text-xs text-neutral-600">
              <li>
                <Link href="/about" className="hover:text-black transition-colors">
                  Pre-Order & Drop Mechanics
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-black transition-colors">
                  Shipping & Delivery
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-black transition-colors">
                  Return & Exchange Policy
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-black transition-colors">
                  Privacy & Data Terms
                </Link>
              </li>
            </ul>
          </div>

          {/* Official Social Channels (Corrected from @wix to @selfmadexyz) */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-black mb-4">
              Community
            </h3>
            <p className="text-xs text-neutral-600 mb-4">
              Follow for confidential drop dates, sample lookbooks, and private previews.
            </p>
            <div className="flex flex-col space-y-2 text-xs font-medium">
              <a
                href="https://www.instagram.com/selfmadexyz"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline flex items-center gap-1.5"
              >
                <span>Instagram:</span>
                <span className="font-semibold text-black">@selfmadexyz</span>
              </a>
              <a
                href="https://www.tiktok.com/@selfmadexyz"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline flex items-center gap-1.5"
              >
                <span>TikTok:</span>
                <span className="font-semibold text-black">@selfmadexyz</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal bar */}
        <div className="mt-16 pt-8 border-t border-neutral-100 flex flex-col sm:flex-row items-center justify-between text-[11px] text-neutral-500 gap-4">
          <p>© 2026 Selfmade101 Limited (trading as Selfmade). All rights reserved.</p>
          <p className="text-neutral-400">
            Engineered as an exclusive scarcity release platform.
          </p>
        </div>
      </div>
    </footer>
  );
}
