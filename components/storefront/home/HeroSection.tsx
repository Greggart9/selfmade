import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-neutral-900 text-white min-h-[85vh] flex items-center">
      {/* Background Hero Photography with Subtle Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1509967419530-da38b4704bc6?q=80&w=2000&auto=format&fit=crop"
          alt="Selfmade 101 Streetwear Edition"
          className="h-full w-full object-cover object-center opacity-40 scale-105 transition-transform duration-1000 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/30" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="max-w-2xl space-y-6">
          {/* Scarcity Pill */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] md:text-xs font-semibold tracking-widest uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Drop 01 Live • Strictly 101 Pieces</span>
          </div>

          {/* Main Headline */}
          <div className="space-y-2">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tighter text-white leading-[0.95]">
              There is only <br />
              ever 101 made.
            </h1>
            <p className="text-sm sm:text-base text-neutral-300 font-light tracking-wide max-w-lg leading-relaxed pt-2">
              We do not restock. We do not re-release. London cultural streetwear
              crafted in limited, numbered capsules.
            </p>
          </div>

          {/* Primary Action Buttons */}
          <div className="pt-4 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center gap-2 bg-white text-black hover:bg-neutral-200 px-8 py-4 text-xs font-bold uppercase tracking-widest transition-all group shadow-lg"
            >
              <span>Shop Current Drop</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 bg-transparent text-white border border-white/40 hover:border-white hover:bg-white/5 px-8 py-4 text-xs font-bold uppercase tracking-widest transition-all"
            >
              <span>1:1 Advisory</span>
            </Link>
          </div>

          {/* Scarcity stats ticker */}
          <div className="pt-8 border-t border-white/15 grid grid-cols-3 gap-4 max-w-md text-white">
            <div>
              <p className="text-lg sm:text-xl font-black">101</p>
              <p className="text-[10px] uppercase tracking-wider text-neutral-400">Total Run</p>
            </div>
            <div>
              <p className="text-lg sm:text-xl font-black">0</p>
              <p className="text-[10px] uppercase tracking-wider text-neutral-400">Restocks</p>
            </div>
            <div>
              <p className="text-lg sm:text-xl font-black">100%</p>
              <p className="text-[10px] uppercase tracking-wider text-neutral-400">Archived Post-Sale</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
