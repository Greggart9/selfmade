"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Clock, Calendar, Check, ArrowRight, ShieldCheck } from "lucide-react";
import { BookingModal, SERVICES_CATALOG, ServiceData } from "@/components/ui/BookingModal";
import { LiquidCarveButton } from "@/components/ui/LiquidCarveButton";

export function BookOnlinePage() {
  const [activeService, setActiveService] = useState<ServiceData | null>(SERVICES_CATALOG[1]); // Default to Brand Audit Call as in screenshot

  return (
    <div className="min-h-screen bg-white text-neutral-900 pt-36 sm:pt-44 lg:pt-48 pb-32">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Navigation Breadcrumb */}
        <div className="mb-8 flex items-center justify-between">
          <LiquidCarveButton
            href="/services"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-neutral-100 text-neutral-800 border border-neutral-200 text-xs font-semibold tracking-wide shadow-xs transition-colors"
            hoverClassName="bg-neutral-950 text-white"
          >
            <ArrowLeft className="w-3.5 h-3.5 mr-1" />
            <span>Back to Services</span>
          </LiquidCarveButton>
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--color-brand-primary)] font-bold">
            London Atelier Schedule
          </span>
        </div>

        {/* Title */}
        <div className="mb-12">
          <h1 className="text-3xl sm:text-5xl font-bold font-display tracking-tight text-neutral-950">
            Schedule an Atelier Consultation
          </h1>
          <p className="mt-3 text-sm text-neutral-600 max-w-xl leading-relaxed">
            Select a service below to configure your add-ons and reserve an exclusive,
            locked appointment slot directly on the calendar.
          </p>
        </div>

        {/* Services List */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICES_CATALOG.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl bg-white border border-neutral-200 p-6 flex flex-col justify-between hover:border-neutral-400 hover:shadow-lg transition-all shadow-sm group"
            >
              <div className="space-y-3">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--color-brand-primary)] font-bold">
                  [ {item.number} • {item.category} ]
                </span>
                <h3 className="text-xl font-bold text-neutral-950 font-display">
                  {item.title}
                </h3>
                <div className="flex items-center gap-3 text-xs text-neutral-600 font-mono">
                  <span className="text-neutral-950 font-bold text-sm">From £{item.basePrice}</span>
                  <span>•</span>
                  <span>{item.duration}</span>
                </div>
                <p className="text-xs text-neutral-600 leading-relaxed pt-2">
                  Includes full session prep, video dialogue with Jalil Bancey, and executive deliverable roadmap.
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-neutral-200">
                <button
                  type="button"
                  onClick={() => setActiveService(item)}
                  className="w-full h-11 rounded-xl bg-neutral-950 hover:bg-[var(--color-brand-primary)] text-white text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-md flex items-center justify-center gap-2 active:scale-98"
                >
                  <span>Configure & Book Slot</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Booking Modal */}
      {activeService && (
        <BookingModal
          service={activeService}
          isOpen={!!activeService}
          onClose={() => setActiveService(null)}
        />
      )}
    </div>
  );
}

export default BookOnlinePage;
