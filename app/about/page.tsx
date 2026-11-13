import React from "react";
import Link from "next/link";
import { Star, ShieldAlert, Award, FileText } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Editorial Hero */}
      <div className="border-b border-neutral-200 bg-neutral-950 text-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-4">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-neutral-400">
            Selfmade101 Limited • London Atelier
          </span>
          <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-[0.95]">
            The 101 Standard: <br />
            An Anti-Mass-Production Manifesto.
          </h1>
          <p className="text-sm sm:text-base text-neutral-300 font-light leading-relaxed max-w-2xl pt-2">
            Selfmade was born from a refusal to accept the endless re-runs, clearance sales, and discarded deadstock of modern fast fashion.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Core Philosophy */}
        <section className="space-y-6">
          <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-400">
            01 / The Origin & Law of Scarcity
          </h2>
          <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-black">
            101 Pieces. Never Restocked.
          </h3>
          <div className="space-y-4 text-sm text-neutral-700 leading-relaxed font-light">
            <p>
              Under the creative direction of Jalil Bancey, Selfmade functions more like an artisanal press than an apparel manufacturer. We believe true cultural significance requires scarcity.
            </p>
            <p>
              Every garment bearing the Selfmade mark is limited to an exact production run of 101 individually numbered pieces. When piece #101 sells out, the garment is immediately decommissioned. The patterns are archived, the screens are wiped, and the edition enters history.
            </p>
          </div>
        </section>

        {/* 3 Pillars */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-neutral-200">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-black font-bold text-xs uppercase tracking-wider">
              <ShieldAlert className="h-4 w-4" />
              <span>Numbered Authenticity</span>
            </div>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Each piece features an internal serial tag registering its number within the 101 allocation.
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-black font-bold text-xs uppercase tracking-wider">
              <Award className="h-4 w-4" />
              <span>Heavyweight Fabrication</span>
            </div>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Milled from dense organic cottons, French terry fleeces, and structured knits designed to wear in, not out.
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-black font-bold text-xs uppercase tracking-wider">
              <Star className="h-4 w-4" />
              <span>The Stars Society</span>
            </div>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Our community loyalty mechanism. Earned through patronage and rewarded with 15-minute priority drop access.
            </p>
          </div>
        </section>

        {/* Selfmade Stars Program Explained */}
        <section className="p-8 bg-neutral-50 border border-neutral-200 space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-black flex items-center gap-2">
            <Star className="h-4 w-4 fill-black" />
            <span>How "Selfmade Stars" Works</span>
          </h3>
          <p className="text-xs text-neutral-600 leading-relaxed">
            Because our drops sell out in minutes, the Selfmade Stars loyalty programme gives dedicated collectors an advantage:
          </p>
          <ul className="space-y-2 text-xs text-neutral-700">
            <li className="flex items-start gap-2">
              <span className="font-bold">•</span>
              <span><strong>101 Welcome Stars:</strong> Automatically granted upon joining our private drop alert list.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold">•</span>
              <span><strong>1 Star per £1 Spent:</strong> Earned on all orders and consultations, credited to your email.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold">•</span>
              <span><strong>VIP Drop Window:</strong> Holders of 100+ Stars receive password-protected entry 15 minutes before public drop launch.</span>
            </li>
          </ul>
        </section>

        {/* Statutory Legal Disclosures (Fixing audit risk) */}
        <section className="pt-8 border-t border-neutral-200 space-y-4 text-xs text-neutral-500">
          <h3 className="font-bold uppercase tracking-wider text-black flex items-center gap-1.5">
            <FileText className="h-4 w-4" />
            <span>Corporate Disclosures & Customer Protection</span>
          </h3>
          <p className="leading-relaxed">
            Selfmade is a trading name of <strong>Selfmade101 Limited</strong>, a company incorporated in England and Wales. 
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <p className="font-semibold text-black">Company Representation:</p>
              <p>Jalil Bancey, CEO & Director</p>
              <p>Selfmade101 Limited</p>
            </div>
            <div>
              <p className="font-semibold text-black">Customer Inquiries & Concierge:</p>
              <p>Orders: concierge@selfmade101.xyz</p>
              <p>Consultations: advisory@selfmade101.xyz</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
