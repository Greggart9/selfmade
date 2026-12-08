"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Star,
  Users,
  Gift,
} from "lucide-react";
import { LiquidCarveButton } from "@/components/ui/LiquidCarveButton";

const rewards = [
  { stars: "100", reward: "£1 off", condition: "Redeem at checkout" },
  { stars: "500", reward: "£5 off", condition: "Orders over £50" },
  { stars: "1,000", reward: "£10 off", condition: "Orders over £100" },
  { stars: "1,500", reward: "£15 off", condition: "Orders over £150" },
];

export function ReferralSection() {
  return (
    <section
      id="stars"
      className="w-full bg-neutral-50 text-neutral-950 border-t border-neutral-200 py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 lg:mb-10">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-brand-primary)] mb-3 font-bold">
               Rewards & Referrals
            </p>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-[-0.06em] text-neutral-950">
              More than a <span className="text-[var(--color-brand-primary)]">purchase.</span>
            </h2>
          </div>

          <p className="max-w-[330px] text-xs sm:text-sm leading-relaxed text-neutral-600">
            Shop, collect Stars, unlock rewards and share the
            experience with friends.
          </p>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-neutral-200 bg-white rounded-2xl overflow-hidden shadow-sm">

          {/* Stars Rewards */}
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-neutral-200">

            <div className="flex items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[var(--color-brand-primary)]/10 text-[var(--color-brand-primary)]">
                  <Star className="w-5 h-5" />
                </div>

                <div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-neutral-950">
                    Selfmade Stars
                  </h3>
                  <p className="text-[11px] text-neutral-500 font-medium">
                    Earn 1 Star for every £1 spent
                  </p>
                </div>
              </div>

              <span className="hidden sm:block font-mono text-[9px] uppercase tracking-wider text-neutral-400 font-bold">
                Member Rewards
              </span>
            </div>

            {/* Reward Rows */}
            <div className="border-t border-neutral-200">
              {rewards.map((item, index) => (
                <div
                  key={item.stars}
                  className={`flex items-center justify-between gap-4 py-4 ${
                    index !== rewards.length - 1
                      ? "border-b border-neutral-100"
                      : ""
                  }`}
                >
                  <div>
                    <p className="text-sm sm:text-base font-bold text-neutral-900">
                      {item.reward}
                    </p>
                    <p className="text-[11px] text-neutral-500 mt-0.5">
                      {item.condition}
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <p className="font-mono text-sm font-bold text-[var(--color-brand-primary)]">
                      {item.stars}
                    </p>
                    <p className="font-mono text-[9px] text-neutral-400 uppercase tracking-wider">
                      Stars
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Refer a Friend */}
          <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-neutral-50/50">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[var(--color-brand-primary)]/10 text-[var(--color-brand-primary)]">
                  <Users className="w-5 h-5" />
                </div>

                <div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-neutral-950">
                    Refer a Friend
                  </h3>
                  <p className="text-[11px] text-neutral-500">
                    Good things are better shared.
                  </p>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-neutral-600 max-w-sm">
                Invite friends to join Selfmade. When they place
                their first qualifying order, you both earn Stars.
              </p>

              {/* Referral Benefits */}
              <div className="grid grid-cols-2 gap-3 mt-7">
                <div className="bg-white border border-neutral-200 p-4 shadow-2xs">
                  <Gift className="w-4 h-4 text-[var(--color-brand-primary)] mb-2" />
                  <p className="font-display text-2xl sm:text-3xl font-bold text-neutral-950">
                    25
                  </p>
                  <p className="text-[10px] text-neutral-500 mt-1">
                    Stars for your friend
                  </p>
                </div>

                <div className="bg-white border border-neutral-200 p-4 shadow-2xs">
                  <Star className="w-4 h-4 text-[var(--color-brand-primary)] mb-2" />
                  <p className="font-display text-2xl sm:text-3xl font-bold text-neutral-950">
                    50
                  </p>
                  <p className="text-[10px] text-neutral-500 mt-1">
                    Stars for you
                  </p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="relative mt-8 pt-5 border-t border-neutral-200">
              <p className="text-[11px] text-neutral-500 mb-4">
                Create an account to access your personal referral link.
              </p>

              <LiquidCarveButton
                href="/shop"
                className="w-full flex items-center justify-between gap-3 bg-neutral-950 text-white rounded-full px-6 py-4 text-[11px] font-bold uppercase tracking-[0.16em] shadow-sm"
                hoverClassName="bg-[var(--color-brand-primary)] text-white"
              >
                <span>Explore The Drops & Join</span>
                <ArrowUpRight className="w-4 h-4" />
              </LiquidCarveButton>
            </div>
          </div>
        </div>

        {/* Footer Line */}
        <div className="flex justify-between items-center gap-4 mt-7 text-neutral-400">
          <p className="font-mono text-[9px] uppercase tracking-[0.16em]">
            SELFMADE — IN PROGRESS.
          </p>
          <p className="font-mono text-[9px] uppercase tracking-[0.16em]">
            Shop. Earn. Repeat.
          </p>
        </div>

      </div>
    </section>
  );
}

export default ReferralSection;
