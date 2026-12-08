"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { BookingModal, SERVICES_CATALOG, ServiceData } from "@/components/ui/BookingModal";
import { FAQSection } from "@/components/section/FAQSection";
import { LiquidCarveButton } from "@/components/ui/LiquidCarveButton";

interface ServiceDisplayItem {
  number: string;
  id: string;
  title: string;
  duration: string;
  price: string;
  category: string;
  image: string;
  imageAlt: string;
  description: string;
  deliverables: string[];
}

const SERVICES_DISPLAY: ServiceDisplayItem[] = [
  {
    number: "01",
    id: "creative-strategy",
    title: "Creative Strategy Session",
    duration: "45 min",
    price: "£69",
    category: "CREATIVE DIRECTION",
    image:
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Creative strategy session",
    description:
      "A focused session to explore your brand direction, creative vision and ideas. Build clarity around what makes your brand different and where it should go next.",
    deliverables: [
      "Review of current brand identity & aesthetic direction",
      "Narrative & drop concept refinement",
      "Immediate actionable feedback document",
    ],
  },
  {
    number: "02",
    id: "brand-audit",
    title: "Brand Audit Call",
    duration: "45 min+",
    price: "From £119",
    category: "BRAND DEVELOPMENT",
    image:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Selfmade brand audit",
    description:
      "An in-depth review of your brand identity, positioning and overall presence. Identify what's working, what needs attention and the opportunities to make your brand stronger.",
    deliverables: [
      "Full digital storefront UX/UI critique",
      "Checkout friction & cart abandonment analysis",
      "Roadmap to increase average order value (AOV)",
    ],
  },
  {
    number: "03",
    id: "growth-consultation",
    title: "1:1 Growth Consultation",
    duration: "2 hr",
    price: "£175",
    category: "GROWTH & STRATEGY",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "One-on-one growth consultation",
    description:
      "A dedicated one-on-one conversation focused on your brand's next stage. Explore growth opportunities, refine your strategy and leave with a clearer direction.",
    deliverables: [
      "Full supply chain & limited release framework",
      "VIP loyalty retention system setup",
      "Post-call recording & strategic implementation sheet",
    ],
  },
];

export function ServicesPage() {
  const [activeService, setActiveService] = useState<ServiceData | null>(null);

  const handleOpenBooking = (serviceId: string) => {
    const found = SERVICES_CATALOG.find((s) => s.id === serviceId) || SERVICES_CATALOG[1];
    setActiveService(found);
  };

  const handleCloseBooking = () => {
    setActiveService(null);
  };

  const scrollToServices = () => {
    const el = document.getElementById("services-grid");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-white text-neutral-950 pt-36 sm:pt-44 lg:pt-48 pb-32">
      {/* ======================================================
          HERO SECTION (CENTERED EDITORIAL WITH ITALIC EMPHASIS)
         ====================================================== */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 text-center mb-20 sm:mb-28 lg:mb-32">


        {/* Large Headline with Italic Serif Accent */}
        <h1 className="max-w-4xl mx-auto pt-10 font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.035em] leading-[1.05] text-neutral-950">
          Strategic advisory that{" "}
          <span className="font-serif italic font-normal text-neutral-800">
            shapes your next chapter.
          </span>
        </h1>

        {/* Subtitle Description */}
        <p className="mt-6 sm:mt-8 max-w-2xl mx-auto text-sm sm:text-base lg:text-lg leading-relaxed text-neutral-600 font-normal">
          From creative direction to full brand audits and private 1:1 growth
          consultations, explore the dedicated advisory sessions designed to give
          your label enduring cultural relevance.
        </p>

        {/* CTA Button */}
        <div className="mt-8 sm:mt-10 flex items-center justify-center gap-4">
          <LiquidCarveButton
            onClick={scrollToServices}
            className="bg-neutral-950 text-white border border-neutral-950 px-8 py-4 text-xs font-bold uppercase tracking-wider shadow-md"
            hoverClassName="bg-[var(--color-brand-primary)] text-white"
          >
            <span className="w-2 h-2 bg-[var(--color-brand-primary)]" />
            <span>Explore Services</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </LiquidCarveButton>
        </div>
      </section>

      {/* ======================================================
          SERVICES STACK (HORIZONTAL RECTANGULAR CARDS)
         ====================================================== */}
      <section
        id="services-grid"
        className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 scroll-mt-36"
      >
        <div className="space-y-6 sm:space-y-8">
          {SERVICES_DISPLAY.map((service) => (
            <article
              key={service.number}
              className="bg-white border border-neutral-200 p-5 sm:p-7 lg:p-8 transition-all duration-500 hover:border-neutral-400 hover:shadow-lg group"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                {/* Left: Image Container (Horizontal Rectangle) */}
                <div className="lg:col-span-5 relative aspect-[16/10] sm:aspect-[16/10] lg:aspect-[4/3] w-full overflow-hidden bg-neutral-100 border border-neutral-200 shrink-0">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Top Left Number Badge (01, 02, 03) */}
                  <div className="absolute top-4 left-4 px-2.5 py-2.5 rounded-full bg-neutral-950/80 backdrop-blur-md border border-neutral-700 text-white text-xs font-mono font-bold tracking-wider shadow-md">
                    {service.number}
                  </div>
                </div>

                {/* Right: Content Details */}
                <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
                  <div>
                    {/* Category Kicker */}
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--color-brand-primary)] font-bold">
                        [ {service.category} ]
                      </span>
                      <span className="text-xs font-mono font-bold text-neutral-500">
                        {service.duration}
                      </span>
                    </div>

                    {/* Service Title */}
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 font-display">
                      {service.title}
                    </h2>

                    {/* Description */}
                    <p className="mt-3 text-xs sm:text-sm text-neutral-600 leading-relaxed font-normal">
                      {service.description}
                    </p>

                    {/* Deliverables Checklist (2 columns on sm+ screens) */}
                    <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-4 border-t border-neutral-200 text-xs text-neutral-700">
                      {service.deliverables.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 leading-relaxed">
                          <span className="text-[var(--color-brand-primary)] font-bold shrink-0">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Bottom Row: Price & Action CTA */}
                  <div className="pt-5 border-t border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-baseline gap-2">
                      <span className="text-xs text-neutral-500 font-medium">Session Fee:</span>
                      <span className="text-2xl font-bold text-neutral-950 font-mono">
                        {service.price}
                      </span>
                    </div>

                    <LiquidCarveButton
                      onClick={() => handleOpenBooking(service.id)}
                      className="bg-neutral-950 text-white border border-neutral-950 rounded-full px-6 py-3.5 text-xs font-bold uppercase tracking-wider shadow-sm"
                      hoverClassName="bg-[var(--color-brand-primary)] text-white"
                    >
                      <span>Explore & Book Service</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </LiquidCarveButton>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ======================================================
          THE ATELIER METHODOLOGY & PROCESS
         ====================================================== */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 mt-24 sm:mt-32">
        <div className="rounded-xl bg-neutral-50 border border-neutral-200 p-8 sm:p-14 lg:p-16 shadow-2xs">
          <div className="max-w-2xl mb-12 sm:mb-16">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--color-brand-primary)] font-bold">
              Methodology
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-neutral-950 font-display mt-2">
              How the advisory process unfolds.
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-neutral-600 leading-relaxed">
              Every consultation is private, direct, and uncompromised by generic agency
              playbooks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
            <div className="space-y-3">
              <span className="text-2xl font-mono font-bold text-[var(--color-brand-primary)]">01</span>
              <h3 className="text-lg font-bold text-neutral-950">Intake & Prep</h3>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                Prior to the call, submit your digital storefront, lookbook comps, or
                creative direction dossier for thorough pre-session audit.
              </p>
            </div>

            <div className="space-y-3">
              <span className="text-2xl font-mono font-bold text-[var(--color-brand-primary)]">02</span>
              <h3 className="text-lg font-bold text-neutral-950">Direct 1:1 Consultation</h3>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                A focused video dialogue addressing supply chain barriers, limited release
                mechanics, high-scarcity pricing, and creative vision.
              </p>
            </div>

            <div className="space-y-3">
              <span className="text-2xl font-mono font-bold text-[var(--color-brand-primary)]">03</span>
              <h3 className="text-lg font-bold text-neutral-950">Actionable Blueprint</h3>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                Within 24 hours, receive your strategic execution sheet, recommended
                suppliers, and session recording.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS (FAQ)*/}
      <FAQSection />

      {/* INTERACTIVE REAL-TIME BOOKING & CALENDAR MODAL*/}
      {activeService && (
        <BookingModal
          service={activeService}
          isOpen={!!activeService}
          onClose={handleCloseBooking}
        />
      )}
    </div>
  );
}

export default ServicesPage;
