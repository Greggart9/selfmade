"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

const FRAME_RADIUS = 16;

export function ImpactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const img = imgRef.current;
    const text = textRef.current;

    if (!section || !image || !img || !text) return;

    const ctx = gsap.context(() => {
      // Dynamic centered initial frame depending on viewport width
      const getStartClip = () => {
        const isMobile = window.innerWidth < 640;
        const w = isMobile ? 200 : 320;
        const h = isMobile ? 260 : 420;
        const x = Math.max((section.clientWidth - w) / 2, 0);
        const y = Math.max((section.clientHeight - h) / 2, 0);
        return `inset(${y}px ${x}px ${y}px ${x}px round ${FRAME_RADIUS}px)`;
      };

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=260%", // Generous scroll distance so the user has plenty of runway
          scrub: 0.6, // Snappy & smooth without laggy overshoot
          pin: true,
          pinSpacing: true, // Guarantees the next section cannot creep in prematurely
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // ── PHASE 1 (0 -> 1.0): Frame opens up to 100% full screen bleed ──
      tl.fromTo(
        image,
        { clipPath: getStartClip },
        { clipPath: "inset(0px 0px 0px 0px round 0px)", duration: 1.0 },
        0
      );

      // Settle scale on the image as it reaches full bleed
      tl.fromTo(img, { scale: 1.25 }, { scale: 1, duration: 1.0 }, 0);

      // ── PHASE 2 (1.0 -> 1.4): Text fades in & rises once image is fully expanded ──
      tl.fromTo(
        text,
        { opacity: 0, y: 40, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.4 },
        1.0
      );

      // ── PHASE 3 (1.4 -> 2.2): SUBSTANTIAL DWELL / HOLD ──
      // The full-bleed image and headline remain 100% visible and locked in place
      // while the user scrolls, ensuring the message is completely seen.
      tl.to({}, { duration: 0.8 });

      // ── PHASE 4 (2.2 -> 2.5): Graceful text transition into next section ──
      tl.to(
        text,
        { opacity: 0, y: -24, duration: 0.3 },
        2.2
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-[100svh] w-full overflow-hidden bg-white z-20"
    >
      {/* Image: starts as a centered preview frame, expands to full bleed */}
      <div
        ref={imageRef}
        className="absolute inset-0 will-change-[clip-path]"
        style={{
          clipPath: `inset(calc(50% - 210px) calc(50% - 160px) round ${FRAME_RADIUS}px)`,
        }}
      >
        <img
          ref={imgRef}
          src="/assets/asset6.jpg"
          alt="Selfmade campaign impact"
          className="h-full w-full object-cover will-change-transform"
        />
        {/* Cinematic dark scrim over the image for readable white text */}
        <div className="absolute inset-0 bg-black/45" />
      </div>

      {/* Headline Text: sits centered, revealed after full expansion */}
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-6 sm:px-12">
        <h2
          ref={textRef}
          style={{ opacity: 0 }}
          className="max-w-4xl text-center text-3xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight text-white font-display"
        >
          The impact on the world is huge.
        </h2>
      </div>
    </section>
  );
}

export default ImpactSection;