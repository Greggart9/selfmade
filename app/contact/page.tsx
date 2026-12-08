"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";

const TOPICS = [
  "Order enquiry",
  "Collaboration",
  "Press & media",
  "Returns & exchanges",
  "General question",
];

export function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", topic: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      {/* ── HERO ── */}
      <div className="relative w-full overflow-hidden bg-neutral-50 border-b border-neutral-200 pt-40 sm:pt-48 pb-24 px-6 text-center">
        <div className="relative z-10 max-w-3xl mx-auto">
          <span className="text-[11px] font-mono font-bold tracking-[0.28em] uppercase text-[var(--color-brand-primary)] block mb-4">
            LONDON ATELIER CONTACT
          </span>
          <h1 className="text-[clamp(2.8rem,8vw,6.5rem)] font-bold tracking-tight text-neutral-950 leading-none font-display">
            Say hello.
          </h1>
          <p className="mt-5 text-neutral-600 text-sm sm:text-base max-w-md mx-auto leading-relaxed">
            We read every message. Expect an individual reply from the London team within 1–2 business days.
          </p>
        </div>
      </div>

      {/* ── FORM + INFO ── */}
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-16 lg:gap-20">

        {/* Form */}
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-neutral-950 font-display tracking-tight mb-8">
            Send us a message
          </h2>

          {sent ? (
            <div className="flex flex-col items-center justify-center text-center py-20 gap-4 bg-neutral-50 rounded-2xl border border-neutral-200">
              <span className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center">
                <Check className="w-7 h-7 text-emerald-600" />
              </span>
              <h3 className="text-xl font-bold text-neutral-950">Message received</h3>
              <p className="text-neutral-600 text-sm max-w-sm">
                Thanks for reaching out. We&apos;ll get back to you within 1–2 business days.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[11px] font-bold tracking-[0.15em] uppercase text-neutral-600 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Your full name"
                    className="w-full bg-white border border-neutral-300 text-neutral-950 placeholder-neutral-400 px-4 py-3.5 text-sm rounded-xl focus:outline-none focus:border-[var(--color-brand-primary)] focus:ring-1 focus:ring-[var(--color-brand-primary)]/30 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold tracking-[0.15em] uppercase text-neutral-600 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="you@example.com"
                    className="w-full bg-white border border-neutral-300 text-neutral-950 placeholder-neutral-400 px-4 py-3.5 text-sm rounded-xl focus:outline-none focus:border-[var(--color-brand-primary)] focus:ring-1 focus:ring-[var(--color-brand-primary)]/30 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold tracking-[0.15em] uppercase text-neutral-600 mb-2">
                  Topic
                </label>
                <select
                  name="topic"
                  value={form.topic}
                  onChange={handleChange}
                  required
                  className="w-full bg-white border border-neutral-300 text-neutral-950 px-4 py-3.5 text-sm rounded-xl focus:outline-none focus:border-[var(--color-brand-primary)] focus:ring-1 focus:ring-[var(--color-brand-primary)]/30 transition-all appearance-none cursor-pointer"
                >
                  <option value="" disabled>Select a topic</option>
                  {TOPICS.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold tracking-[0.15em] uppercase text-neutral-600 mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  placeholder="Tell us everything..."
                  className="w-full bg-white border border-neutral-300 text-neutral-950 placeholder-neutral-400 px-4 py-3.5 text-sm rounded-xl focus:outline-none focus:border-[var(--color-brand-primary)] focus:ring-1 focus:ring-[var(--color-brand-primary)]/30 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-neutral-950 hover:bg-[var(--color-brand-primary)] text-white font-semibold text-xs uppercase tracking-wider px-10 py-4 rounded-full transition-colors duration-300 cursor-pointer shadow-md active:scale-98"
              >
                Send message
                <span className="text-base leading-none">→</span>
              </button>
            </form>
          )}
        </div>

        {/* Info panel */}
        <div className="space-y-10">
          <div>
            <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[var(--color-brand-primary)] block mb-3 font-mono">
              Direct Inquiries
            </span>
            <p className="text-neutral-950 font-semibold text-sm">hello@selfmade101.xyz</p>
            <p className="text-neutral-500 text-xs mt-1">We reply within 1–2 business days.</p>
          </div>

          <div>
            <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[var(--color-brand-primary)] block mb-3 font-mono">
              Collaborations & Press
            </span>
            <p className="text-neutral-950 font-semibold text-sm">press@selfmade101.xyz</p>
            <p className="text-neutral-500 text-xs mt-1">
              For editorial features, partnership enquiries, and creative collabs.
            </p>
          </div>

          <div>
            <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[var(--color-brand-primary)] block mb-3 font-mono">
              Based in
            </span>
            <p className="text-neutral-950 font-semibold text-sm">London, UK</p>
            <p className="text-neutral-500 text-xs mt-1">Shipping worldwide with trackable carrier dispatch.</p>
          </div>

          <div className="border-t border-neutral-200 pt-8">
            <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-neutral-500 block mb-3 font-mono">
              Selfmade 101 Standard
            </span>
            <p className="text-xs text-neutral-600 leading-relaxed max-w-[280px]">
              Strictly 101 individually numbered pieces per edition. No restocks. Built with intention — worn with purpose.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default ContactPage;
