"use client";

import * as React from "react";
import { useEffect, useRef } from "react";
import Link from "next/link";

/* ------------------------------------------------------------------ */
/*  Tuning                                                             */
/* ------------------------------------------------------------------ */

const FOLLOW_TAU_MIN = 0.02;
const FOLLOW_TAU_MAX = 0.4;
const GROW_TAU = 0.12;
const SQUASH_TAU = 0.09;
const SQUASH_PER_PX_PER_SEC = 0.0011;
const SQUASH_MAX = 1.6;
const SEGMENTS = 40;

const HIDDEN = "circle(0px at 50% 50%)";

// Structural classes that are always applied
const STRUCTURE =
  "relative isolate inline-flex cursor-pointer select-none items-center justify-center overflow-hidden whitespace-nowrap transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-50";

// Used only when you don't pass className / hoverClassName
const DEFAULT_CLASS =
  "bg-neutral-950 text-white border border-neutral-950 rounded-full px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] shadow-sm";
const DEFAULT_HOVER = "bg-[var(--color-brand-primary)] text-white";

/* ------------------------------------------------------------------ */
/*  Blob shape (a rotated, stretched ellipse as a clip-path polygon)   */
/* ------------------------------------------------------------------ */

const UNIT = Array.from({ length: SEGMENTS }, (_, i) => {
  const t = (i / SEGMENTS) * Math.PI * 2;
  return [Math.cos(t), Math.sin(t)] as const;
});

function blobPath(cx: number, cy: number, rx: number, ry: number, angle: number) {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const pts = UNIT.map(([ux, uy]) => {
    const px = ux * rx;
    const py = uy * ry;
    return `${(cx + px * cos - py * sin).toFixed(1)}px ${(
      cy +
      px * sin +
      py * cos
    ).toFixed(1)}px`;
  });
  return `polygon(${pts.join(",")})`;
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export type LiquidCarveButtonProps = Omit<
  React.HTMLAttributes<HTMLElement>,
  "children"
> & {
  children: React.ReactNode;
  /** Pass an href to render a link instead of a button */
  href?: string;
  /** Open external links in a new tab (default true) */
  newTab?: boolean;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  /** Classes for the hover state (bg, text color) shown inside the blob */
  hoverClassName?: string;
  /** Blob diameter in px */
  blobSize?: number;
  /** 0–100. Higher = the blob lags more behind the cursor */
  smoothness?: number;
};

export function LiquidCarveButton({
  children,
  href,
  newTab = false,
  type = "button",
  disabled,
  className,
  hoverClassName,
  blobSize = 140,
  smoothness = 55,
  ...rest
}: LiquidCarveButtonProps) {
  const rootRef = useRef<HTMLElement | null>(null);
  const layerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const layer = layerRef.current;
    if (!root || !layer) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = Math.min(100, Math.max(0, smoothness)) / 100;
    const posTau = FOLLOW_TAU_MIN + t * (FOLLOW_TAU_MAX - FOLLOW_TAU_MIN);
    const targetR = blobSize / 2;

    const s = {
      x: 0, y: 0, tx: 0, ty: 0,
      r: 0, tr: 0,
      squash: 1, angle: 0,
      hovering: false,
    };

    let raf = 0;
    let last = 0;

    const tick = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;

      const k = 1 - Math.exp(-dt / posTau);
      const dx = (s.tx - s.x) * k;
      const dy = (s.ty - s.y) * k;
      s.x += dx;
      s.y += dy;

      const speed = Math.hypot(dx, dy) / dt;
      const wantSquash = Math.min(SQUASH_MAX, 1 + speed * SQUASH_PER_PX_PER_SEC);
      s.squash += (wantSquash - s.squash) * (1 - Math.exp(-dt / SQUASH_TAU));
      if (speed > 8) s.angle = Math.atan2(dy, dx);

      s.r += (s.tr - s.r) * (1 - Math.exp(-dt / GROW_TAU));

      // Fully shrunk after leaving: hide and stop
      if (!s.hovering && s.r < 0.3) {
        layer.style.clipPath = HIDDEN;
        raf = 0;
        return;
      }

      layer.style.clipPath = blobPath(
        s.x,
        s.y,
        s.r * s.squash,
        s.r / s.squash,
        s.angle
      );

      // Settled while hovering: stop until the pointer moves again
      const settled =
        s.hovering &&
        Math.abs(s.tx - s.x) < 0.1 &&
        Math.abs(s.ty - s.y) < 0.1 &&
        Math.abs(s.tr - s.r) < 0.1 &&
        Math.abs(s.squash - 1) < 0.01;

      raf = settled ? 0 : requestAnimationFrame(tick);
    };

    const start = () => {
      if (!raf) {
        last = 0;
        raf = requestAnimationFrame(tick);
      }
    };

    const local = (e: PointerEvent) => {
      const rect = layer.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      s.hovering = true;

      if (reduced) {
        layer.style.clipPath = "inset(0px)";
        return;
      }

      const p = local(e);
      s.x = s.tx = p.x;
      s.y = s.ty = p.y;
      s.tr = targetR;
      start();
    };

    const onMove = (e: PointerEvent) => {
      if (!s.hovering || reduced) return;
      const p = local(e);
      s.tx = p.x;
      s.ty = p.y;
      start();
    };

    const onLeave = () => {
      s.hovering = false;
      if (reduced) {
        layer.style.clipPath = HIDDEN;
        return;
      }
      s.tr = 0;
      start();
    };

    root.addEventListener("pointerenter", onEnter);
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      root.removeEventListener("pointerenter", onEnter);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, [blobSize, smoothness]);

  const classes = `${STRUCTURE} ${className ?? DEFAULT_CLASS}`;

  const content = (
    <>
      {/* Normal state (defines the button size) */}
      <span className="inline-flex items-center gap-2">{children}</span>

      {/* Hover state, revealed only inside the blob */}
      <span
        ref={layerRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 flex items-center justify-center ${
          hoverClassName ?? DEFAULT_HOVER
        }`}
        style={{ padding: "inherit", boxSizing: "border-box", clipPath: HIDDEN }}
      >
        <span className="inline-flex items-center gap-2">{children}</span>
      </span>
    </>
  );

  if (href) {
    const internal = href.startsWith("/") || href.startsWith("#");

    if (internal) {
      return (
        <Link
          href={href}
          ref={rootRef as React.Ref<HTMLAnchorElement>}
          className={classes}
          {...rest}
        >
          {content}
        </Link>
      );
    }

    return (
      <a
        href={href}
        target={newTab ? "_blank" : undefined}
        rel={newTab ? "noopener noreferrer" : undefined}
        ref={rootRef as React.Ref<HTMLAnchorElement>}
        className={classes}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      ref={rootRef as React.Ref<HTMLButtonElement>}
      className={classes}
      {...rest}
    >
      {content}
    </button>
  );
}

export default LiquidCarveButton;