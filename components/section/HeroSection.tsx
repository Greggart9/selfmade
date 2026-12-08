"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Bell, Check, Clock } from "lucide-react";
import { LiquidCarveButton } from "../ui/LiquidCarveButton";
import { HERO_DROP_CONFIG, HeroDropConfig } from "@/lib/data/hero-config";

const HERO_IMAGES = {
  // Change these image URLs whenever you want.
  model: "/assets/asset3.png",
  collection: "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=400&q=85",
};

function useCountdown(targetDateStr: string) {
  const [timeLeft, setTimeLeft] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
    isComplete: false,
  });

  useEffect(() => {
    const target = new Date(targetDateStr).getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const difference = target - now;

      if (difference <= 0) {
        setTimeLeft({ days: "00", hours: "00", minutes: "00", seconds: "00", isComplete: true });
        return;
      }

      const d = Math.floor(difference / (1000 * 60 * 60 * 24));
      const h = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const m = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({
        days: String(d).padStart(2, "0"),
        hours: String(h).padStart(2, "0"),
        minutes: String(m).padStart(2, "0"),
        seconds: String(s).padStart(2, "0"),
        isComplete: false,
      });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [targetDateStr]);

  return timeLeft;
}

export function HeroSection({
  isHotDrop: propHotDrop,
  dropConfig = HERO_DROP_CONFIG,
}: {
  isHotDrop?: boolean;
  dropConfig?: HeroDropConfig;
}) {
  const isHotDrop = propHotDrop !== undefined ? propHotDrop : dropConfig.isHotDrop;
  const timeLeft = useCountdown(dropConfig.targetDate);
  const [emailInput, setEmailInput] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleNotifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmailInput("");
    }, 4000);
  };

  return (
    <section className="relative isolate min-h-[760px] h-screen max-h-[950px] w-full overflow-hidden bg-[radial-gradient(ellipse_at_50%_40%,#c0392b_0%,#94241c_50%,#5a110d_100%)] text-white">

      {/* LARGE BACKGROUND TEXT */}
      <h1 className="pointer-events-none absolute left-1/2 top-[15%] z-0 -translate-x-1/2 whitespace-nowrap font-black leading-none tracking-[-0.07em] text-[var(--color-hero-watermark)] text-[22vw] md:top-[20%] md:text-[18vw]">
        SELFMADE
      </h1>

      {/* CENTER MODEL */}
      <div className="absolute bottom-0 left-1/2 z-[5] flex h-[65%] w-full -translate-x-1/2 items-end justify-center md:h-[86%] md:w-[58%]">
        <img
          src={HERO_IMAGES.model}
          alt="Selfmade fashion model"
          className="h-full w-full object-contain object-bottom drop-shadow-[0_20px_35px_rgba(0,0,0,0.35)]"
        />
      </div>

      {/* ======================================================
          LEFT HERO CONTENT:
          1. STANDARD MODE: EXACT ORIGINAL UNTOUCHED LOOK
          2. HOT DROP MODE: LIVE COUNTDOWN & EARLY ACCESS NOTIFY
         ====================================================== */}
      {!isHotDrop ? (
        /* STANDARD LOOKBOOK MODE (EXACT ORIGINAL CODE & CLASSES) */
        <div className="absolute bottom-[17%] left-[6%] z-10 max-w-[310px] sm:max-w-[360px] md:bottom-[18%] md:left-[5.5%]">
          <p className="mb-4 text-xs sm:text-[13px] leading-relaxed text-white/90 font-normal">
            Inspired by the city, engineered for cultural permanence — heavyweight 101 editions made to be lived with, and kept for years.
          </p>

          <LiquidCarveButton
            href="/shop"
            blobSize={72}
            className="bg-white text-[var(--color-brand-primary)] border border-[var(--color-brand-primary)] rounded-full px-8 py-4 text-xs font-bold uppercase tracking-[0.16em]"
            hoverClassName="bg-[var(--color-brand-primary)] text-white"
          >
            Shop the collection
            <ArrowRight className="h-4 w-4" />
          </LiquidCarveButton>
        </div>
      ) : (
        /* HOT DROP UPCOMING COUNTDOWN MODE */
        <div className="absolute bottom-[14%] left-[6%] z-10 max-w-[340px] sm:max-w-[400px] md:bottom-[16%] md:left-[5.5%] animate-fade-in">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/35 px-3.5 py-1 text-[10px] font-mono tracking-widest uppercase backdrop-blur-md shadow-xs">
            <span className="h-2 w-2 rounded-full bg-[var(--color-brand-accent-light)] animate-pulse" />
            <span>DROP {dropConfig.dropNumber} // {dropConfig.badge}</span>
          </div>

          {/* Title */}
          <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white leading-tight">
            {dropConfig.dropTitle}
          </h2>

          {/* Real-time Countdown Timer */}
          <div className="my-3.5 flex items-center gap-2 sm:gap-2.5">
            <div className="flex flex-col items-center justify-center rounded-xl bg-black/45 border border-white/20 px-3 py-2 backdrop-blur-md min-w-[56px] shadow-sm">
              <span className="font-mono text-xl sm:text-2xl font-bold text-white">{timeLeft.days}</span>
              <span className="text-[8px] font-mono uppercase tracking-wider text-white/70">Days</span>
            </div>
            <span className="text-xl font-bold text-white/40">:</span>
            <div className="flex flex-col items-center justify-center rounded-xl bg-black/45 border border-white/20 px-3 py-2 backdrop-blur-md min-w-[56px] shadow-sm">
              <span className="font-mono text-xl sm:text-2xl font-bold text-white">{timeLeft.hours}</span>
              <span className="text-[8px] font-mono uppercase tracking-wider text-white/70">Hours</span>
            </div>
            <span className="text-xl font-bold text-white/40">:</span>
            <div className="flex flex-col items-center justify-center rounded-xl bg-black/45 border border-white/20 px-3 py-2 backdrop-blur-md min-w-[56px] shadow-sm">
              <span className="font-mono text-xl sm:text-2xl font-bold text-white">{timeLeft.minutes}</span>
              <span className="text-[8px] font-mono uppercase tracking-wider text-white/70">Mins</span>
            </div>
            <span className="text-xl font-bold text-white/40">:</span>
            <div className="flex flex-col items-center justify-center rounded-xl bg-black/45 border border-white/20 px-3 py-2 backdrop-blur-md min-w-[56px] shadow-sm">
              <span className="font-mono text-xl sm:text-2xl font-bold text-[var(--color-brand-accent-light)]">{timeLeft.seconds}</span>
              <span className="text-[8px] font-mono uppercase tracking-wider text-white/70">Secs</span>
            </div>
          </div>

          <p className="mb-4 text-xs sm:text-[12.5px] leading-relaxed text-white/85 font-normal">
            {dropConfig.description}
          </p>

          {/* Early Access RSVP Notification Form */}
          {!subscribed ? (
            <form onSubmit={handleNotifySubmit} className="flex items-center gap-2">
              <input
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="Enter email for early unlock..."
                required
                className="h-11 flex-1 rounded-full bg-black/40 border border-white/30 px-4 text-xs text-white placeholder:text-white/60 focus:bg-black/60 focus:outline-none focus:border-white transition-all backdrop-blur-sm"
              />
              <button
                type="submit"
                className="h-11 px-5 rounded-full bg-white text-neutral-950 hover:bg-[var(--color-brand-primary)] hover:text-white text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-md shrink-0 cursor-pointer"
              >
                Notify Me
              </button>
            </form>
          ) : (
            <div className="flex items-center gap-2 rounded-full bg-emerald-950/80 border border-emerald-500/50 px-4 py-2 text-xs text-emerald-200 font-medium backdrop-blur-md">
              <Check className="h-4 w-4 text-emerald-400" />
              <span>You&apos;re registered for Drop {dropConfig.dropNumber} early access!</span>
            </div>
          )}

          <div className="mt-3">
            <Link href="/shop" className="text-[11px] font-mono tracking-wider text-white/70 hover:text-white underline transition-colors">
              Browse current archive in the meantime →
            </Link>
          </div>
        </div>
      )}

      {/* BOTTOM LEFT BRAND TEXT */}
      <div className="absolute bottom-[5%] left-[6%] z-10 md:left-[5.5%]">
        <span className="mb-1 block text-[10px] tracking-wide text-white/75 md:text-xs">
          {!isHotDrop ? "STREETWEAR VIBES" : "LIMITED ARCHIVE LOCK"}
        </span>

        <h3 className="text-sm font-normal tracking-wide md:text-base">
          {!isHotDrop ? "DEFINE YOUR STYLE." : dropConfig.dropEdition}
        </h3>
      </div>

      {/* BOTTOM RIGHT COLLECTION (UNTOUCHED) */}
      <div className="absolute bottom-[5%] right-[6%] z-10 text-right md:right-[5.5%]">
        <div className="relative mb-3 ml-auto h-[75px] w-[65px] overflow-hidden rounded-md md:h-[110px] md:w-[100px]">
          <img
            src={HERO_IMAGES.collection}
            alt="Latest collection"
            className="h-full w-full object-cover"
          />

          <button
            aria-label="Play collection video"
            className="absolute left-1/2 top-1/2 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[10px] text-[var(--color-brand-dark)] shadow-md transition-transform hover:scale-110"
          >
            ▶
          </button>
        </div>

        <h3 className="text-xs font-normal md:text-[15px]">
          COLLECTION
        </h3>

        <span className="text-[10px] text-white/75 md:text-xs">
          2026
        </span>
      </div>

    </section>
  );
}

export default HeroSection;
