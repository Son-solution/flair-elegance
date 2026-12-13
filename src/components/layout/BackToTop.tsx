"use client";

import { useLenis } from "@/components/motion/SmoothScroll";

export function BackToTop() {
  const lenis = useLenis();
  return (
    <button
      type="button"
      className="hit group inline-flex min-h-6 items-center gap-2 hover:text-white"
      onClick={() => (lenis ? lenis.scrollTo(0, { duration: 2.2 }) : window.scrollTo({ top: 0, behavior: "smooth" }))}
    >
      Nach oben
      <span aria-hidden className="inline-block transition-transform duration-500 group-hover:-translate-y-1">
        ↑
      </span>
    </button>
  );
}
