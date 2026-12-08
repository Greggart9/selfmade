"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { LiquidCarveButton } from "@/components/ui/LiquidCarveButton";

const services = [
  {
    number: "01",
    title: "Creative Strategy Session",
    duration: "45 min",
    price: "£69",
    category: "CREATIVE DIRECTION",
    image: "/assets/asset6.jpg",
    imageAlt: "Creative strategy session",
    description:
      "A focused session to explore your brand direction, creative vision and ideas. Build clarity around what makes your brand different and where it should go next.",
  },
  {
    number: "02",
    title: "Brand Audit Call",
    duration: "45 min",
    price: "£119",
    category: "BRAND DEVELOPMENT",
    image: "/assets/asset6.jpg",
    imageAlt: "Selfmade brand audit",
    description:
      "An in-depth review of your brand identity, positioning and overall presence. Identify what's working, what needs attention and the opportunities to make your brand stronger.",
  },
  {
    number: "03",
    title: "1:1 Growth Consultation",
    duration: "2 hr",
    price: "£175",
    category: "GROWTH & STRATEGY",
    image: "/assets/asset6.jpg",
    imageAlt: "One-on-one growth consultation",
    description:
      "A dedicated one-on-one conversation focused on your brand's next stage. Explore growth opportunities, refine your strategy and leave with a clearer direction.",
  },
];

export function ServicesSection() {
  // null = all closed on load
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="services"
      className="relative w-full border-t border-neutral-200 bg-neutral-50 py-24 text-neutral-950 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end lg:mb-16">
          <div>
            <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-brand-primary)] sm:text-xs font-bold">
               What We Offer
            </p>

            <h2 className="font-display text-4xl font-bold leading-[0.95] tracking-[-0.055em] sm:text-5xl lg:text-6xl text-neutral-950">
              Our Services<span className="text-[var(--color-brand-primary)]">.</span>
            </h2>
          </div>

          <p className="max-w-[340px] text-sm leading-[1.8] text-neutral-600">
            Thoughtful conversations and creative direction to help build,
            refine and move your brand forward.
          </p>
        </div>

        {/* Expandable Services */}
        <div className="space-y-3">
          {services.map((service, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={service.number}
                className={`border transition-colors duration-300 overflow-hidden ${
                  isOpen
                    ? "border-neutral-950 bg-white shadow-sm"
                    : "border-neutral-200 bg-white hover:border-neutral-400"
                }`}
              >
                {/* Clickable Row */}
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="group flex w-full cursor-pointer items-center justify-between gap-5 px-5 py-7 text-left sm:px-8 sm:py-9 lg:py-10"
                >
                  <div className="flex min-w-0 items-center gap-5 sm:gap-8">
                    <span className="shrink-0 font-mono text-[10px] tracking-widest text-[var(--color-brand-primary)] font-bold sm:text-xs">
                      [ {service.number} ]
                    </span>

                    <h3 className="font-display text-lg font-bold uppercase tracking-tight text-neutral-950 sm:text-2xl lg:text-[28px]">
                      {service.title}
                    </h3>
                  </div>

                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center transition-all duration-300 sm:h-11 sm:w-11 ${
                      isOpen
                        ? "rotate-45 bg-neutral-950 text-white"
                        : "text-neutral-700 "
                    }`}
                  >
                    <Plus className="h-4 w-4 sm:h-5 sm:w-5" />
                  </span>
                </button>

                {/* Expanded Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: 0.4,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-neutral-200 px-5 pb-8 pt-7 sm:px-8 sm:pb-10">
                        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 lg:gap-14">
                          {/* Service Image */}
                          <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100 border border-neutral-200">
                            <img
                              src={service.image}
                              alt={service.imageAlt}
                              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                            />
                          </div>

                          {/* Service Details */}
                          <div className="flex flex-col items-start">
                            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-brand-primary)] font-bold">
                              [ {service.category} ]
                            </p>

                            <h4 className="mb-4 font-display text-2xl font-bold uppercase leading-tight tracking-tight text-neutral-950 sm:text-3xl lg:text-4xl">
                              {service.title}
                            </h4>

                            <p className="max-w-lg text-sm leading-[1.9] text-neutral-600 sm:text-base">
                              {service.description}
                            </p>

                            {/* Duration and Price */}
                            <div className="mt-8 flex w-full items-center gap-12 border-t border-neutral-200 pt-6">
                              <div>
                                <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.15em] text-neutral-400">
                                  Duration
                                </p>
                                <p className="text-sm font-semibold text-neutral-800">
                                  {service.duration}
                                </p>
                              </div>

                              <div>
                                <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.15em] text-neutral-400">
                                  Price
                                </p>
                                <p className="text-lg font-bold text-neutral-950 font-mono">
                                  {service.price}
                                </p>
                              </div>
                            </div>

                            <div className="mt-7">
                              <LiquidCarveButton
                                href="/services"
                                className="bg-neutral-950 text-white border border-neutral-950 rounded-full px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.16em] shadow-sm"
                                hoverClassName="bg-[var(--color-brand-primary)] text-white"
                              >
                                Book Now
                                <ArrowRight className="h-4 w-4" />
                              </LiquidCarveButton>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Bottom Signature */}
        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-neutral-200 pt-6 sm:flex-row sm:items-center lg:mt-16 text-neutral-900">
          <p className="font-display text-xl tracking-tight font-bold">
            SELFMADE <span className="text-[var(--color-brand-primary)]">—</span> IN PROGRESS.
          </p>

          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500">
            Three ways to move forward.
          </p>
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;