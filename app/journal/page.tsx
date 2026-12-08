"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Search, X, SlidersHorizontal, ChevronDown, Check } from "lucide-react";
import { ALL_JOURNAL_POSTS, JournalPost } from "@/lib/data/journal";
import { LiquidCarveButton } from "@/components/ui/LiquidCarveButton";

const CATEGORIES = ["ALL", "CULTURE", "GROWTH", "STYLE", "COMMUNITY", "CRAFT", "PHILOSOPHY"];

export default function JournalPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeArticle, setActiveArticle] = useState<JournalPost | null>(null);
  const [mobileFilterOpen, setMobileFilterOpen] = useState<boolean>(false);

  // Filtered articles
  const filteredArticles = useMemo(() => {
    return ALL_JOURNAL_POSTS.filter((post) => {
      const matchesCategory =
        selectedCategory === "ALL" || post.category.toUpperCase() === selectedCategory;
      const matchesQuery =
        !searchQuery ||
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const featuredArticle = filteredArticles[0] || ALL_JOURNAL_POSTS[0];
  const gridArticles = filteredArticles.filter((item) => item.id !== featuredArticle?.id);

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text-primary)] selection:bg-[var(--color-brand-primary)] selection:text-[var(--color-text-light)] pt-36 sm:pt-44 lg:pt-48 pb-32">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Navigation Breadcrumb */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--color-brand-primary)] font-bold">
            SELFMADE LONDON ARCHIVE • ESSAYS &amp; DISPATCHES
          </span>
        </div>

        {/* Page Title & Mission */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 lg:mb-16">
          <div className="space-y-4 max-w-2xl">
            <span className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface-light)] px-5 py-1.5 text-[11px] font-medium tracking-wide shadow-xs text-[var(--color-text-primary)] inline-block">
              Journal
            </span>
            <h1 className="mt-4 text-4xl sm:text-6xl lg:text-[68px] font-bold tracking-tight text-[var(--color-text-primary)] leading-[0.95]">
              The Journal<span className="text-[var(--color-brand-primary)]">.</span>
            </h1>
            <p className="text-sm sm:text-base text-[var(--color-text-secondary)] font-normal leading-relaxed pt-2">
              Thoughts, ideas and cultural stories from the world of Selfmade. Limited London editions made to be lived with, and kept for years.
            </p>
          </div>

          {/* Search & Filter Controls */}
          <div className="w-full lg:w-72">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-text-secondary)]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search essays..."
                aria-label="Search essays"
                className="w-full h-11 pl-10 pr-4 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] text-xs text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:bg-[var(--color-background)] focus:outline-none focus:border-[var(--color-brand-primary)] transition-colors shadow-xs"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] text-xs"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Category Filters: Desktop Horizontal Pills + Mobile Icon Dropdown */}
        <div className="mb-10 sm:mb-12">
          {/* Desktop Pills (hidden on mobile) */}
          <div className="hidden md:flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-[11px] font-mono tracking-wider font-bold transition-all cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? "bg-[var(--color-text-primary)] text-[var(--color-text-light)] shadow-sm"
                      : "bg-[var(--color-surface-light)] border border-[var(--color-border-subtle)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface)] hover:text-[var(--color-text-primary)]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Mobile Icon Filter Button + Dropdown (visible on mobile only) */}
          <div className="relative md:hidden w-full">
            <button
              type="button"
              onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
              aria-label="Filter journal categories"
              className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] text-xs font-mono font-bold text-[var(--color-text-primary)] transition-colors cursor-pointer shadow-xs"
            >
              <span className="flex items-center gap-2">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[var(--color-brand-primary)]" />
                <span className="text-[var(--color-text-secondary)] font-sans font-normal">Topic:</span>
                <span className="font-mono text-[var(--color-text-primary)]">{selectedCategory}</span>
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[var(--color-text-secondary)] transition-transform duration-200 ${
                  mobileFilterOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {mobileFilterOpen && (
              <div className="absolute left-0 right-0 top-full mt-2 z-30 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl shadow-xl p-2 flex flex-col gap-1">
                {CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(cat);
                        setMobileFilterOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-mono transition-colors cursor-pointer ${
                        active
                          ? "bg-[var(--color-text-primary)] text-[var(--color-text-light)] font-bold shadow-sm"
                          : "text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-light)] hover:text-[var(--color-text-primary)]"
                      }`}
                    >
                      <span>{cat}</span>
                      {active && <Check className="w-3.5 h-3.5" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* 1. TOP FEATURED ARTICLE (Controlled via global CSS variables) */}
        {featuredArticle && (
          <div
            onClick={() => setActiveArticle(featuredArticle)}
            className="group relative mb-7 grid overflow-hidden rounded-[24px] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-xs transition-all duration-500 hover:shadow-md md:min-h-[420px] md:grid-cols-2 cursor-pointer"
          >
            {/* FEATURED IMAGE */}
            <div className="relative h-[290px] overflow-hidden bg-[var(--color-surface-light)] md:h-[420px]">
              <img
                src={featuredArticle.image}
                alt={featuredArticle.title}
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />

              {/* IMAGE CONTAINER FADE */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--color-surface)] md:bg-gradient-to-r md:from-transparent md:via-[var(--color-surface)]/20 md:to-[var(--color-surface)]" />
            </div>

            {/* FEATURED CONTENT */}
            <div className="relative flex min-h-[350px] flex-col justify-between px-6 py-7 sm:px-9 sm:py-9 md:min-h-[420px] md:px-10 md:py-8 lg:px-12 lg:py-10">
              <div>
                <span className="inline-flex rounded-full bg-[var(--color-background)] border border-[var(--color-border)] px-3.5 py-1.5 text-[10px] font-medium text-[var(--color-text-primary)] shadow-xs">
                  {featuredArticle.category}
                </span>

                <h3 className="mt-6 max-w-[490px] text-[29px] font-semibold leading-[1.12] tracking-[-0.045em] text-[var(--color-text-primary)] sm:text-4xl lg:text-[42px] group-hover:text-[var(--color-brand-primary)] transition-colors">
                  {featuredArticle.title}
                </h3>

                <p className="mt-5 max-w-[460px] text-[14px] leading-[1.65] text-[var(--color-text-secondary)] sm:text-[15px]">
                  {featuredArticle.excerpt}
                </p>
              </div>

              <div className="mt-10 flex items-end justify-between border-t border-[var(--color-border)] pt-6">
                <span className="flex items-center gap-2 text-[10px] font-medium text-[var(--color-text-secondary)]">
                  <span className="h-[7px] w-[7px] rounded-full bg-[var(--color-brand-primary)]" />
                  {featuredArticle.readTime}
                </span>

                <span className="font-serif text-lg italic text-[var(--color-text-primary)]">
                  by Selfmade
                </span>
              </div>

              {/* Hover indicator */}
              <span className="absolute bottom-8 right-8 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-[var(--color-brand-primary)] hover:bg-[var(--color-brand-secondary)] text-[var(--color-text-light)] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 md:bottom-10 md:right-12">
                ↗
              </span>
            </div>
          </div>
        )}

        {/* 2. ARCHIVE GRID OF ESSAYS (Controlled via global CSS variables) */}
        <div className="mb-8 mt-14 flex items-center justify-between border-b border-[var(--color-border)] pb-4">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--color-text-primary)]">
            Recent Dispatches
          </h2>
          <span className="text-xs font-mono text-[var(--color-text-secondary)]">
            Showing {filteredArticles.length} {filteredArticles.length === 1 ? "article" : "articles"}
          </span>
        </div>

        {gridArticles.length === 0 ? (
          <div className="py-20 text-center bg-[var(--color-surface)] rounded-2xl border border-[var(--color-border)] shadow-xs">
            <p className="text-sm text-[var(--color-text-secondary)]">No articles found matching &quot;{searchQuery}&quot;.</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("ALL");
                setSearchQuery("");
              }}
              className="mt-4 text-xs font-bold uppercase tracking-widest text-[var(--color-brand-primary)] hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {gridArticles.map((post) => (
              <div
                key={post.id}
                onClick={() => setActiveArticle(post)}
                className="group relative overflow-hidden rounded-[22px] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-xs transition-all duration-500 hover:-translate-y-1 hover:shadow-md cursor-pointer"
              >
                {/* CARD IMAGE */}
                <div className="relative h-[240px] overflow-hidden bg-[var(--color-surface-light)] sm:h-[220px] lg:h-[235px]">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />

                  {/* PERSISTENT IMAGE FADE */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--color-surface)]" />

                  {/* CATEGORY TAG */}
                  <span className="absolute right-3 top-3 z-10 rounded-full border border-[var(--color-border)] bg-[var(--color-background)]/95 px-3.5 py-1.5 text-[10px] font-medium text-[var(--color-text-primary)] shadow-xs backdrop-blur-sm">
                    {post.category}
                  </span>
                </div>

                {/* CARD CONTENT */}
                <div className="relative flex min-h-[190px] flex-col px-5 pb-5 pt-3 sm:px-4 lg:px-5">
                  <h3 className="max-w-[350px] text-[18px] font-semibold leading-[1.3] tracking-[-0.035em] text-[var(--color-text-primary)] sm:text-[17px] lg:text-[18px] group-hover:text-[var(--color-brand-primary)] transition-colors">
                    {post.title}
                  </h3>

                  <p className="mt-2.5 line-clamp-2 text-[13px] leading-[1.6] text-[var(--color-text-secondary)]">
                    {post.excerpt}
                  </p>

                  <div className="mt-auto flex items-center justify-between pt-5 border-t border-[var(--color-border)]">
                    <span className="text-[10px] font-medium text-[var(--color-text-secondary)]">
                      {post.readTime}
                    </span>

                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--color-border)] text-sm transition-all duration-300 group-hover:border-[var(--color-brand-primary)] group-hover:bg-[var(--color-brand-primary)] group-hover:text-[var(--color-text-light)]">
                      ↗
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 3. BOTTOM NEWSLETTER / CTA BANNER */}
        <div className="mt-20 sm:mt-28 rounded-3xl bg-[var(--color-brand-dark)] text-white p-8 sm:p-14 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <span className="font-mono text-[10px] font-bold tracking-[0.25em] uppercase text-[var(--color-brand-accent-light)]">
              [ LIMITED RUN DISPATCH ]
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
              Wear the Culture. <br className="hidden sm:inline" />
              Keep the Identity.
            </h2>
            <p className="text-sm text-white/70 max-w-md mx-auto pt-1 leading-relaxed">
              Every drop is numbered 1 of 101. Once depleted, the pattern is sealed in London forever.
            </p>

            <div className="pt-6 flex justify-center">
              <LiquidCarveButton
                href="/shop"
                className="bg-white text-neutral-950 rounded-full px-9 py-3.5 text-xs font-bold uppercase tracking-[0.18em] shadow-xl inline-flex items-center gap-2 cursor-pointer"
                hoverClassName="bg-[var(--color-brand-primary)] text-white"
              >
                <span>Shop Limited Drops</span>
                <ArrowUpRight className="w-4 h-4 ml-1" />
              </LiquidCarveButton>
            </div>
          </div>
        </div>
      </div>

      {/* ======================================================
          FULL ARTICLE READER MODAL
         ====================================================== */}
      <AnimatePresence>
        {activeArticle && (
          <div
            role="dialog"
            aria-modal="true"
            onClick={(e) => {
              if (e.target === e.currentTarget) setActiveArticle(null);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-md animate-fade-in"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-3xl max-h-[85vh] bg-[var(--color-background)] rounded-3xl overflow-hidden shadow-2xl border border-[var(--color-border)] flex flex-col"
            >
              {/* Top Modal Header */}
              <div className="p-6 border-b border-[var(--color-border)] flex items-center justify-between shrink-0 bg-[var(--color-background)] sticky top-0 z-10">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-[var(--color-brand-primary)]/10 text-[var(--color-brand-primary)]">
                    {activeArticle.category}
                  </span>
                  <span className="text-xs font-mono text-[var(--color-text-secondary)]">
                    {activeArticle.date} • {activeArticle.readTime}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="w-9 h-9 rounded-full bg-[var(--color-surface)] hover:bg-[var(--color-surface-light)] flex items-center justify-center text-[var(--color-text-primary)] transition-colors cursor-pointer"
                  aria-label="Close article"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Article Body */}
              <div className="p-6 sm:p-10 overflow-y-auto space-y-6">
                <div>
                  <h1 className="text-2xl sm:text-4xl font-bold text-[var(--color-text-primary)] tracking-tight leading-tight">
                    {activeArticle.title}
                  </h1>
                  <p className="mt-2 text-xs font-mono text-[var(--color-text-secondary)] uppercase tracking-widest">
                    By {activeArticle.author} • London Atelier
                  </p>
                </div>

                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[var(--color-surface-light)] shadow-sm">
                  <img
                    src={activeArticle.image}
                    alt={activeArticle.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-4 text-sm sm:text-base text-[var(--color-text-primary)] leading-relaxed font-normal">
                  {activeArticle.content ? (
                    activeArticle.content.map((paragraph, idx) => (
                      <p key={idx} className="leading-relaxed">
                        {paragraph}
                      </p>
                    ))
                  ) : (
                    <p className="leading-relaxed">{activeArticle.excerpt}</p>
                  )}
                </div>

                {activeArticle.tags && (
                  <div className="pt-4 border-t border-[var(--color-border)] flex flex-wrap gap-2">
                    {activeArticle.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-mono uppercase tracking-wider px-3 py-1 rounded-md bg-[var(--color-surface)] text-[var(--color-text-secondary)] font-semibold"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="pt-6 border-t border-[var(--color-border)] flex items-center justify-between">
                  <span className="text-xs text-[var(--color-text-secondary)] font-mono">
                    Selfmade 101 Limited London
                  </span>
                  <LiquidCarveButton
                    href="/shop"
                    className="bg-[var(--color-text-primary)] text-[var(--color-text-light)] rounded-full px-6 py-2.5 text-xs font-bold uppercase tracking-wider cursor-pointer"
                    hoverClassName="bg-[var(--color-brand-primary)] text-white"
                  >
                    Explore Drops
                  </LiquidCarveButton>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
