
"use client";

const BrandMarqueeSection = () => {
  const words = [
    "SELFMADE",
    "BUILT DIFFERENT",
    "NO SHORTCUTS",
    "OWN YOUR STORY",
  ];

  const MarqueeContent = ({ muted = false }: { muted?: boolean }) => (
    <>
      {words.map((word, index) => (
        <span
          key={index}
          className="flex shrink-0 items-center gap-7 whitespace-nowrap md:gap-12"
        >
          {word}
          <span
            className={`text-[0.3em] ${
              muted ? "text-[var(--color-brand-primary)]" : "text-neutral-300"
            }`}
          >
            ✳
          </span>
        </span>
      ))}
    </>
  );

  return (
    <section className="relative isolate flex min-h-[85svh] w-full flex-col justify-center overflow-hidden bg-white py-24 md:py-32 border-b border-neutral-200">

      {/* Ambient Background */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: `
            radial-gradient(ellipse at 50% 45%, color-mix(in srgb, var(--color-brand-primary) 6%, transparent) 0%, transparent 60%),
            radial-gradient(ellipse at 50% 100%, rgba(0,0,0,0.02) 0%, transparent 60%)
          `,
        }}
      />

      {/* Top Border */}
      <div className="absolute left-0 top-0 h-px w-full bg-neutral-200" />

      {/* Top Label */}
      <div className="absolute left-0 right-0 top-10 flex items-center justify-center px-6 md:top-14">
        <div className="flex items-center gap-3">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-brand-primary)]" />
          <span className="text-[9px] font-semibold uppercase tracking-[0.35em] text-neutral-500 md:text-[10px]">
            A different state of mind
          </span>
        </div>
      </div>

      {/* Marquee Area */}
      <div className="relative flex flex-col gap-16 md:gap-24">

        {/* Top Marquee - Moves Left */}
        <div className="relative flex w-full -rotate-[5deg] overflow-hidden">
          <div className="marquee-track marquee-left flex w-max items-center">
            {[0, 1].map((item) => (
              <div
                key={item}
                aria-hidden={item === 1}
                className="flex shrink-0 items-center gap-7 pr-7 text-[clamp(1.5rem,5vw,5rem)] font-black leading-none tracking-[-0.075em] text-[var(--color-brand-primary)] md:gap-12 md:pr-12"
              >
                <MarqueeContent />
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Marquee - Moves Right */}
        <div className="relative flex w-full rotate-[5deg] overflow-hidden">
          <div className="marquee-track marquee-right flex w-max items-center">
            {[0, 1].map((item) => (
              <div
                key={item}
                aria-hidden={item === 1}
                className="flex shrink-0 items-center gap-7 pr-7 text-[clamp(1.5rem,5vw,5rem)] font-black leading-none tracking-[-0.075em] text-neutral-900 md:gap-12 md:pr-12"
              >
                <MarqueeContent muted />
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Bottom Label */}
      <div className="absolute bottom-10 left-0 right-0 flex items-center justify-center px-6 md:bottom-14">
        <span className="text-[9px] font-medium uppercase tracking-[0.3em] text-neutral-400 md:text-[10px]">
          In progress. Always.
        </span>
      </div>

      {/* Bottom Border */}
      <div className="absolute bottom-0 left-0 h-px w-full bg-neutral-200" />

      <style jsx>{`
        .marquee-track {
          width: max-content;
          will-change: transform;
          animation-duration: 38s;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }

        .marquee-left {
          animation-name: moveLeft;
        }

        .marquee-right {
          animation-name: moveRight;
        }

        @keyframes moveLeft {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @keyframes moveRight {
          from {
            transform: translateX(-50%);
          }
          to {
            transform: translateX(0);
          }
        }

        @media (max-width: 768px) {
          .marquee-track {
            animation-duration: 28s;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .marquee-track {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
};

export { BrandMarqueeSection };
export default BrandMarqueeSection;
