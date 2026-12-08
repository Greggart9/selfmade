"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { LiquidCarveButton } from "@/components/ui/LiquidCarveButton";

const TEAM_MEMBERS = [
  {
    name: "Jalil Bancey",
    role: "FOUNDER & CREATIVE DIRECTION",
    imageUrl:
      "https://res.cloudinary.com/degearesj/image/upload/v1792109981/asset5_1_swgwd7.jpg",
  },
  {
    name: "Tomas Reiner",
    role: "HEAD OF FABRICATION & REPAIRS",
    imageUrl:
      "https://res.cloudinary.com/degearesj/image/upload/v1792109982/asset3_4_kbwoxd.jpg",
  },
  {
    name: "Aurélie Dumas",
    role: "ATELIER FINISHING & COMMUNITY",
    imageUrl:
      "https://res.cloudinary.com/degearesj/image/upload/v1792109982/asset4_3_nlosjq.jpg",
  },
];

const PILLARS = [
  {
    num: "01 — THE 101 STANDARD",
    title: "101 Pieces. Never Restocked.",
    description:
      "Each month, we release strictly 101 numbered pieces, emphasizing individuality and limited availability. When piece #101 sells out, the pattern enters the London archive.",
  },
  {
    num: "02 — DISCIPLINE & CRAFT",
    title: "Discipline when it's inconvenient",
    description:
      "Heavyweight bespoke fabrications, custom hardware, and consistency when nobody's watching. We would rather make one garment properly than six of them quickly.",
  },
  {
    num: "03 — THE COMMUNITY",
    title: "You're part of the build",
    description:
      "Most brands wait until they've made it to tell their story. We're doing the opposite. We're building in real time. If you're here early, you're not just buying into a brand — you're part of the build.",
  },
];

export function AboutPage() {
  const scrollToManifesto = () => {
    const el = document.getElementById("manifesto");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900 selection:bg-neutral-900 selection:text-white pt-36 sm:pt-44 lg:pt-48 pb-24 sm:pb-32 px-6 sm:px-10 lg:px-12 select-none">
      <div className="max-w-[1320px] mx-auto">
        {/* ======================================================
            1. TOP SECTION: THE SELFMADE STORY & MISSION
           ====================================================== */}
        <section aria-label="The Selfmade Story" className="mb-12 sm:mb-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="space-y-3 sm:space-y-4 max-w-xl">
              <p className="text-[11px] sm:text-xs font-mono font-bold tracking-[0.25em] uppercase text-[var(--color-brand-primary)]">
                OUR MISSION AND VALUES
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight text-neutral-950 leading-[1.08] font-display">
                The Selfmade Story
              </h1>
            </div>

            <div className="max-w-lg lg:pb-1 space-y-4">
              <p className="text-sm sm:text-base lg:text-[17px] text-neutral-600 font-normal leading-relaxed">
                Selfmade is a unique streetwear brand based in London. Each month, we release only 101 exclusive pieces, emphasizing individuality and limited availability. With a commitment to quality and style, we aim to enhance brand awareness while building a passionate community through emails and social media engagement.
              </p>
              <div>
                <button
                  type="button"
                  onClick={scrollToManifesto}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-900 text-xs font-semibold tracking-wider transition-colors border border-neutral-300 cursor-pointer shadow-xs"
                >
                  <span>Discover More</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[var(--color-brand-primary)]" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================
            2. LARGE HERO ATELIER & STUDIO IMAGE
           ====================================================== */}
        <div className="relative w-full max-w-[1320px] mx-auto aspect-[1320/776] lg:h-[680px] overflow-hidden bg-neutral-100 shadow-2xl mb-20 sm:mb-28 border border-neutral-200">
          <img
            src="/assets/asset6.jpg"
            alt="Selfmade atelier London studio"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* ======================================================
            3. SECTION: THE MANIFESTO (REAL-TIME BUILD STORY)
           ====================================================== */}
        <section
          id="manifesto"
          aria-label="Manifesto"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start mb-20 sm:mb-28 scroll-mt-36"
        >
          <div className="lg:col-span-5 space-y-3">
            <span className="text-[11px] font-mono font-bold tracking-[0.25em] uppercase text-[var(--color-brand-primary)]">
              THE STANDARD
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-950 tracking-tight leading-[1.12] font-display">
              Selfmade isn’t a clothing brand. <br />
              <span className="text-[var(--color-brand-primary)]">It’s a standard.</span>
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-4 text-sm sm:text-[16px] text-neutral-600 font-normal leading-relaxed">
            <p>
              This started with nothing — no stock, no momentum, no safety net. Just pressure to become more and a refusal to stay average.
            </p>
            <p>
              Most people wait until they’ve &ldquo;made it&rdquo; to tell their story. We’re doing the opposite. <strong className="text-neutral-950 font-semibold">We’re building it in real time.</strong>
            </p>
            <p>
              Every product, every drop, every decision is part of that process. Some of it works. Some of it doesn’t. But it all moves forward.
            </p>
            <p>
              Selfmade stands for discipline when it’s inconvenient. Ownership when things go wrong. And consistency when nobody’s watching.
            </p>
            <p>
              This isn’t about looking successful. It’s about becoming someone who can’t be ignored.
            </p>
            <p className="pt-3 text-neutral-900 font-medium border-t border-neutral-200">
              If you’re here early, you’re not just buying into a brand. You’re part of the build.
            </p>
            <p className="text-xs font-mono tracking-widest uppercase text-[var(--color-brand-primary)] font-bold">
              Selfmade — In Progress.
            </p>
          </div>
        </section>

        {/* ======================================================
            4. SECTION: THE 3 PILLARS (01 STANDARD, 02 DISCIPLINE, 03 COMMUNITY)
           ====================================================== */}
        <section
          aria-label="Selfmade Pillars"
          className="border-t border-neutral-200 pt-10 sm:pt-14 mb-24 sm:mb-32"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 lg:gap-12">
            {PILLARS.map((pillar) => (
              <div key={pillar.num} className="space-y-3 sm:space-y-4">
                <p className="text-[11px] font-mono font-bold tracking-[0.25em] uppercase text-[var(--color-brand-primary)]">
                  {pillar.num}
                </p>
                <h3 className="text-2xl sm:text-3xl font-bold text-neutral-950 tracking-tight leading-snug font-display">
                  {pillar.title}
                </h3>
                <p className="text-sm sm:text-base text-neutral-600 font-normal leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ======================================================
            5. SECTION: THE TEAM / PEOPLE BEHIND THE BUILD
           ====================================================== */}
        <section
          aria-label="The Team"
          className="mb-24 sm:mb-36"
        >
          <div className="mb-10 sm:mb-12">
            <span className="text-[11px] font-mono font-bold tracking-[0.25em] uppercase text-[var(--color-brand-primary)]">
              ATELIER ROSTER
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-neutral-950 tracking-tight font-display mt-1">
              The people who make it
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {TEAM_MEMBERS.map((member) => (
              <div key={member.name} className="group">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-neutral-100 shadow-md border border-neutral-200">
                  <img
                    src={member.imageUrl}
                    alt={member.name}
                    loading="lazy"
                    className="w-full h-full object-cover object-center will-change-transform transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500" />
                </div>

                <div className="pt-4 sm:pt-5">
                  <h3 className="text-xl sm:text-2xl font-bold text-neutral-950 tracking-tight font-display">
                    {member.name}
                  </h3>
                  <p className="text-[11px] font-mono font-bold tracking-[0.22em] uppercase text-neutral-500 mt-1">
                    {member.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ======================================================
            6. SECTION: FINAL CTA ("THERE'S ONLY EVER 101 PIECES MADE. WE DON'T RESTOCK.")
           ====================================================== */}
        <section
          aria-label="I Want One Call to Action"
          className="py-16 sm:py-20 text-center border-t border-neutral-200"
        >
          <span className="text-[11px] font-mono font-bold tracking-[0.25em] uppercase text-[var(--color-brand-primary)] mb-3 block">
            STRICT 101 ALLOCATION
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-neutral-950 tracking-tight leading-tight max-w-3xl mx-auto mb-4 font-display">
            There’s only ever 101 pieces made. <br className="hidden sm:inline" />
            We don’t restock.
          </h2>
          <p className="text-sm text-neutral-600 max-w-md mx-auto mb-8 font-normal">
            Individually serialized 1-101. Once an edition is depleted, the pattern is sealed in the London archive forever.
          </p>

          <div className="flex justify-center">
            <LiquidCarveButton
              href="/shop"
              className="bg-neutral-950 text-white rounded-full px-10 py-4 text-xs font-bold uppercase tracking-[0.2em] shadow-xl inline-flex items-center gap-2.5 cursor-pointer"
              hoverClassName="bg-[var(--color-brand-primary)] text-white"
            >
              <span>I WANT ONE!</span>
              <ArrowUpRight className="w-4 h-4 ml-1" />
            </LiquidCarveButton>
          </div>
        </section>
      </div>
    </div>
  );
}

export default AboutPage;
