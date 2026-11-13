import React from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Sparkles } from "lucide-react";

export function ServicesBanner() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      <div className="bg-neutral-50 border border-neutral-200 p-8 sm:p-14 lg:p-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Text */}
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-neutral-500">
              <Sparkles className="h-3 w-3 text-black" />
              <span>Executive Advisory & Creative Direction</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-black">
              1:1 Consultations with Jalil Bancey
            </h2>

            <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed max-w-2xl">
              Beyond apparel, Selfmade101 provides strategic creative consulting, brand identity audits, and direct-to-consumer growth blueprints for emerging designers and creative founders.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs text-neutral-800">
              <div className="flex items-center gap-2">
                <span className="font-bold text-black">•</span>
                <span>Creative Strategy (45m)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-black">•</span>
                <span>Full Brand Audit Call (45m)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-black">•</span>
                <span>1:1 Growth Session (2hr)</span>
              </div>
            </div>
          </div>

          {/* Right Action */}
          <div className="lg:col-span-4 flex flex-col sm:items-start lg:items-end justify-center">
            <Link
              href="/services"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-black text-white hover:bg-neutral-800 px-8 py-4 text-xs font-bold uppercase tracking-widest transition-all shadow-sm"
            >
              <Calendar className="h-4 w-4" />
              <span>Book A Session</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <p className="text-[10px] text-neutral-400 mt-2 text-center sm:text-left">
              Direct calendar scheduling • Confirmed slots
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
