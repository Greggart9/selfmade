
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { LiquidCarveButton } from "@/components/ui/LiquidCarveButton";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative min-h-screen lg:min-h-[100svh] overflow-hidden bg-white text-neutral-950 border-t border-neutral-200 flex items-center py-20 sm:py-24 lg:py-16"
    >
      <div className="w-full max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">

        {/* Section Header */}
        <div className="flex items-center justify-between mb-12 lg:mb-14">
          <p className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.2em] text-[var(--color-brand-primary)] font-bold">
             The Selfmade Story
          </p>

          <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-400">
            EST. LONDON
          </span>
        </div>

       {/* Main Layout */}
<div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">

  {/* Left: Brand Story — 50% */}
  <div className="flex flex-col justify-center">
    <p className="text-neutral-500 text-[10px] sm:text-xs uppercase tracking-[0.18em] mb-7 font-mono font-medium">
      More than what you wear.
    </p>

    <h2 className="font-display text-[clamp(3.8rem,7.5vw,7rem)] font-bold uppercase tracking-[-0.07em] leading-[0.85] text-neutral-950">
      Made to
      <br />
      stand <span className="text-[var(--color-brand-primary)]">apart.</span>
    </h2>

    <p className="max-w-[420px] text-sm sm:text-base leading-[1.9] text-neutral-600 mt-9">
      Built in London for those who value individuality.
      Limited pieces, intentional drops, and no interest
      in following the crowd.
    </p>
  </div>

  {/* Right: Campaign Image — 50% */}
  <div className="relative w-full h-[480px] sm:h-[560px] lg:h-[min(65svh,680px)] overflow-hidden bg-neutral-100 border border-neutral-200 shadow-sm">

    <Image
      src="/assets/asset6.jpg"
      alt="Selfmade streetwear campaign"
      fill
      sizes="(max-width: 1024px) 100vw, 50vw"
      className="object-cover"
      priority
    />

    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/10 pointer-events-none" />

    <div className="absolute top-5 left-5 right-5 flex justify-between items-center">
      <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-white/85">
        SELFMADE / 001
      </span>

      <span className="w-2 h-2 rounded-full bg-[var(--color-brand-primary)] shadow-[0_0_12px_var(--color-brand-primary)]" />
    </div>

    <div className="absolute bottom-0 left-0 p-6 sm:p-8">
      <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--color-brand-accent-light)] mb-3">
        Built with intention.
      </p>

      <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold uppercase leading-[1.05] tracking-tight text-white">
        No shortcuts.
        <br />
        Just becoming.
      </h3>
    </div>
  </div>
</div>

        {/* Bottom Signature */}
        <div className="mt-14 lg:mt-12 pt-6 border-t border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-5 text-neutral-900">

          <p className="font-display text-xl text-neutral-950 tracking-tight font-bold">
            SELFMADE <span className="text-[var(--color-brand-primary)]">—</span> IN PROGRESS.
          </p>

          <LiquidCarveButton
            href="/shop"
            blobSize={72}
            className="bg-neutral-950 text-white border border-neutral-950 rounded-full px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.18em] shadow-sm"
            hoverClassName="bg-white text-black"
          >
            Explore the collection
            <ArrowUpRight className="w-3.5 h-3.5" />
          </LiquidCarveButton>

        </div>

      </div>
    </section>
  );
}

export default AboutSection;
