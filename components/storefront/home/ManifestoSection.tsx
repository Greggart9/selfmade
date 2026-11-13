import React from "react";
import Link from "next/link";

export function ManifestoSection() {
  return (
    <section className="bg-black text-white py-24 px-4 sm:px-6 lg:px-8 border-y border-neutral-900">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Bold Typography */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-[10px] font-bold tracking-[0.25em] text-neutral-400 uppercase">
              The 101 Standard
            </span>

            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tighter leading-[1.05]">
              Selfmade isn’t just clothing. <br />
              It’s a standard of scarcity.
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-neutral-300 font-light leading-relaxed max-w-xl">
              <p>
                Mass production dilutes culture. When everyone wears the same garment, identity disappears.
              </p>
              <p>
                Selfmade was established in London under a single immutable law: every release is manufactured in a strict run of exactly 101 individually numbered pieces. When piece #101 sells, the pattern is permanently retired.
              </p>
              <p className="text-white font-medium">
                No restocks. No seasonal remakes. No exceptions.
              </p>
            </div>

            <div className="pt-4">
              <Link
                href="/about"
                className="inline-block border-b border-white pb-1 text-xs font-bold uppercase tracking-widest text-white hover:text-neutral-400 hover:border-neutral-400 transition-colors"
              >
                Read The Full Brand Story ➔
              </Link>
            </div>
          </div>

          {/* Right Column: Editorial Graphic / Stamp */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative p-8 sm:p-12 border border-white/20 bg-neutral-950 max-w-sm w-full text-center space-y-6">
              <div className="text-5xl sm:text-6xl font-black tracking-tighter text-white">
                101
              </div>

              <div className="h-px w-16 bg-white/40 mx-auto" />

              <div className="space-y-2 text-xs uppercase tracking-wider text-neutral-400">
                <p className="font-semibold text-white">Capsule Protocol</p>
                <p>Limited Production Run</p>
                <p>Individual Archival Tracking</p>
                <p>London Design Atelier</p>
              </div>

              <div className="pt-2 text-[10px] font-mono text-neutral-500 uppercase">
                Selfmade101 Limited © London
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
