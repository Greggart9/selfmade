"use client";

import React, { useState } from "react";
import { Star, CheckCircle2, ArrowRight } from "lucide-react";

export function VipClubSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <section id="stars" className="bg-neutral-900 text-white py-24 px-4 sm:px-6 lg:px-8 border-t border-neutral-800">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        {/* Star Icon Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 text-white text-[10px] font-bold uppercase tracking-widest border border-white/15">
          <Star className="h-3.5 w-3.5 fill-white text-white" />
          <span>Selfmade Stars Loyalty & VIP Drop Access</span>
        </div>

        {/* Headline */}
        <div className="space-y-3">
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
            Access The Drop 15 Minutes Early.
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400 max-w-lg mx-auto leading-relaxed">
            Because every release is limited to 101 pieces, drops sell out fast. 
            Members receive password access 15 minutes before public drop, plus 
            <span className="text-white font-semibold"> 101 bonus Selfmade Stars</span> on sign-up.
          </p>
        </div>

        {/* Email Capture Form */}
        {submitted ? (
          <div className="p-6 bg-white/5 border border-white/20 max-w-md mx-auto space-y-2">
            <div className="flex items-center justify-center gap-2 text-emerald-400 font-bold text-sm uppercase tracking-wider">
              <CheckCircle2 className="h-4 w-4" />
              <span>You’re On The VIP List</span>
            </div>
            <p className="text-xs text-neutral-300">
              101 Selfmade Stars have been credited to <span className="text-white font-medium">{email}</span>. You will receive private early-access passwords prior to each release.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="flex-1 bg-neutral-800/80 border border-neutral-700 px-4 py-3.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-white transition-colors"
            />
            <button
              type="submit"
              className="bg-white text-black hover:bg-neutral-200 px-6 py-3.5 text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-1.5"
            >
              <span>Join Club</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </form>
        )}

        {/* Perks list */}
        <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-neutral-400 max-w-2xl mx-auto border-t border-neutral-800">
          <div>
            <span className="font-semibold text-white block mb-0.5">15-Min Drop Window</span>
            <span>Beat the public queue before sell-out</span>
          </div>
          <div>
            <span className="font-semibold text-white block mb-0.5">Selfmade Stars</span>
            <span>Earn 1 Star per £1 spent across store</span>
          </div>
          <div>
            <span className="font-semibold text-white block mb-0.5">Private Lookbooks</span>
            <span>Confidential preview links per season</span>
          </div>
        </div>
      </div>
    </section>
  );
}
