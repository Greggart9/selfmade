import React from "react";
import Link from "next/link";
import { LATEST_JOURNAL_POSTS } from "@/lib/data/journal";

export function BlogSection() {
  const [featured, ...posts] = LATEST_JOURNAL_POSTS;

  return (
    <section className="relative w-full overflow-hidden bg-[var(--color-background)] px-5 py-20 text-[var(--color-text-primary)] sm:px-8 md:py-28 lg:px-12 border-t border-[var(--color-border-subtle)]">
      <div className="mx-auto max-w-[1320px]">
        {/* SECTION HEADER */}
        <div className="mb-12 flex flex-col items-center text-center md:mb-16">
          <span className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface-light)] px-5 py-1.5 text-[11px] font-medium tracking-wide shadow-xs text-[var(--color-text-primary)]">
            Journal
          </span>

          <h2 className="mt-6 max-w-[700px] text-[36px] font-medium leading-[1.08] tracking-[-0.055em] text-[var(--color-text-primary)] sm:text-5xl md:text-[58px]">
            Stories, style &{" "}
            <span className="font-serif italic font-normal text-[var(--color-brand-primary)]">
              everything
            </span>
            <br className="hidden sm:block" />
            {" "}in between.
          </h2>

          <p className="mt-4 max-w-[390px] text-sm leading-relaxed text-[var(--color-text-secondary)]">
            Thoughts, ideas and stories from the world of Selfmade.
          </p>
        </div>

        {/* FEATURED JOURNAL */}
        <Link
          href={featured.href}
          className="group relative mb-7 grid overflow-hidden rounded-[24px] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-xs transition-all duration-500 hover:shadow-md md:min-h-[420px] md:grid-cols-2"
        >
          {/* FEATURED IMAGE */}
          <div className="relative h-[290px] overflow-hidden bg-[var(--color-surface-light)] md:h-[420px]">
            <img
              src={featured.image}
              alt={featured.title}
              className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />

            {/* IMAGE CONTAINER FADE */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--color-surface)] md:bg-gradient-to-r md:from-transparent md:via-[var(--color-surface)]/20 md:to-[var(--color-surface)]" />
          </div>

          {/* FEATURED CONTENT */}
          <div className="relative flex min-h-[350px] flex-col justify-between px-6 py-7 sm:px-9 sm:py-9 md:min-h-[420px] md:px-10 md:py-8 lg:px-12 lg:py-10">
            <div>
              <span className="inline-flex rounded-full bg-[var(--color-background)] border border-[var(--color-border)] px-3.5 py-1.5 text-[10px] font-medium text-[var(--color-text-primary)] shadow-xs">
                {featured.category}
              </span>

              <h3 className="mt-6 max-w-[490px] text-[29px] font-semibold leading-[1.12] tracking-[-0.045em] text-[var(--color-text-primary)] sm:text-4xl lg:text-[42px] group-hover:text-[var(--color-brand-primary)] transition-colors">
                {featured.title}
              </h3>

              <p className="mt-5 max-w-[460px] text-[14px] leading-[1.65] text-[var(--color-text-secondary)] sm:text-[15px]">
                {featured.excerpt}
              </p>
            </div>

            <div className="mt-10 flex items-end justify-between border-t border-[var(--color-border)] pt-6">
              <span className="flex items-center gap-2 text-[10px] font-medium text-[var(--color-text-secondary)]">
                <span className="h-[7px] w-[7px] rounded-full bg-[var(--color-brand-primary)]" />
                {featured.readTime}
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
        </Link>

        {/* THREE SECONDARY JOURNAL CARDS */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {posts.map((post) => (
            <Link
              key={post.id}
              href={post.href}
              className="group relative overflow-hidden rounded-[22px] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-xs transition-all duration-500 hover:-translate-y-1 hover:shadow-md"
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
            </Link>
          ))}
        </div>

        {/* OPTIONAL JOURNAL LINK */}
        <div className="mt-12 flex justify-center">
          <Link
            href="/journal"
            className="group inline-flex items-center gap-4 rounded-full border border-[var(--color-border)] bg-transparent px-7 py-3.5 text-xs font-medium text-[var(--color-text-primary)] transition-all duration-300 hover:border-[var(--color-brand-primary)] hover:bg-[var(--color-brand-primary)] hover:text-[var(--color-text-light)]"
          >
            Explore All Stories
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default BlogSection;
