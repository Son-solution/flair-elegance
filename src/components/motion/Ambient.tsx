"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/** Animated film grain (CSS, stepped) — fixed over the whole site. */
export function Grain() {
  return <div aria-hidden className="grain" />;
}

/**
 * A soft silver light pool that wanders on a Lissajous path when idle and
 * leans towards the pointer when it moves. Runs on the GSAP ticker and
 * pauses when the tab is hidden.
 */
export function AmbientLight({
  className = "",
  intensity = 0.16,
  size = 70,
}: {
  className?: string;
  intensity?: number;
  size?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const host = el.parentElement!;
    let px = 0.5,
      py = 0.4,
      tx = 0.5,
      ty = 0.4,
      last = performance.now(),
      visible = true;
    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width;
      ty = (e.clientY - r.top) / r.height;
      last = performance.now();
    };
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(host);
    const tick = (time: number) => {
      if (!visible || document.hidden) return;
      const idle = performance.now() - last > 2500;
      if (idle) {
        tx = 0.5 + Math.sin(time * 0.11) * 0.32;
        ty = 0.45 + Math.sin(time * 0.17 + 1.3) * 0.22;
      }
      px += (tx - px) * 0.025;
      py += (ty - py) * 0.025;
      el.style.setProperty("--lx", `${(px * 100).toFixed(2)}%`);
      el.style.setProperty("--ly", `${(py * 100).toFixed(2)}%`);
    };
    host.addEventListener("pointermove", onMove, { passive: true });
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      host.removeEventListener("pointermove", onMove);
      io.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{
        background: `radial-gradient(${size}vmax ${size * 0.7}vmax at var(--lx,50%) var(--ly,40%), rgba(235,235,235,${intensity}), rgba(200,200,200,${intensity * 0.35}) 30%, transparent 62%)`,
        mixBlendMode: "screen",
      }}
    />
  );
}
