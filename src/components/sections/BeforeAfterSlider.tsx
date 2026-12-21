"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import type { BeforeAfterPair } from "@/lib/types";

/**
 * Vorher/Nachher comparison — both photographs share one frame; a hairline
 * divider with a silver handle reveals one or the other.
 *
 * - mouse + touch dragging via Pointer Events (pointer capture)
 * - touch-action: pan-y → vertical page scrolling stays native, only horizontal
 *   drags move the divider
 * - keyboard: role="slider", ←/→ (5 %), Shift+←/→ (1 %), Home/End, PageUp/PageDown
 * - natural colours (no grayscale), cinematic entrance unless reduced motion
 * - position updates write a CSS variable directly (no React re-render per frame)
 */
export function BeforeAfterSlider({ pair, priority = false, sizes = "(min-width: 1024px) 50vw, 100vw" }: { pair: BeforeAfterPair; priority?: boolean; sizes?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const handle = useRef<HTMLDivElement>(null);
  const pos = useRef(50);
  const dragging = useRef(false);
  const [label, setLabel] = useState(50); // for aria-valuetext, updated at the end of a drag

  const apply = useCallback((v: number, announce = false) => {
    const clamped = Math.min(100, Math.max(0, v));
    pos.current = clamped;
    root.current?.style.setProperty("--ba-pos", `${clamped}%`);
    handle.current?.setAttribute("aria-valuenow", String(Math.round(clamped)));
    if (announce) setLabel(Math.round(clamped));
  }, []);

  const fromPointer = useCallback(
    (clientX: number) => {
      const r = root.current!.getBoundingClientRect();
      apply(((clientX - r.left) / r.width) * 100);
    },
    [apply],
  );

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    dragging.current = true;
    root.current?.setPointerCapture(e.pointerId);
    root.current?.setAttribute("data-dragging", "");
    fromPointer(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (dragging.current) fromPointer(e.clientX);
  };
  const end = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    dragging.current = false;
    root.current?.releasePointerCapture?.(e.pointerId);
    root.current?.removeAttribute("data-dragging");
    setLabel(Math.round(pos.current));
  };

  const onKey = (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 1 : 5;
    const map: Record<string, number> = { ArrowLeft: -step, ArrowDown: -step, ArrowRight: step, ArrowUp: step, PageDown: -20, PageUp: 20 };
    if (e.key in map) apply(pos.current + map[e.key], true);
    else if (e.key === "Home") apply(0, true);
    else if (e.key === "End") apply(100, true);
    else return;
    e.preventDefault();
  };

  // entrance: the frame opens, then the divider makes one slow, quiet pass
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const st = { trigger: root.current, start: "top 82%", once: true };
        gsap.fromTo(root.current, { clipPath: "inset(12% 12% 12% 12%)", opacity: 0 }, { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, duration: 1.5, ease: "expo.out", scrollTrigger: st });
        const sweep = { v: 50 };
        gsap.timeline({ scrollTrigger: st, delay: 0.9 })
          .to(sweep, { v: 34, duration: 1.1, ease: "power2.inOut", onUpdate: () => !dragging.current && apply(sweep.v) })
          .to(sweep, { v: 50, duration: 1.3, ease: "power3.inOut", onUpdate: () => !dragging.current && apply(sweep.v) });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <figure className="w-full">
    <div
      ref={root}
      className="ba group relative isolate aspect-[4/5] w-full touch-pan-y select-none overflow-hidden bg-charcoal-900"
      style={{ ["--ba-pos" as string]: "50%" }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={end}
      onPointerCancel={end}
    >
      {/* Nachher (base) */}
      <Image src={pair.after.src} alt={pair.after.alt} fill sizes={sizes} priority={priority} className="pointer-events-none object-cover" draggable={false} />
      {/* Vorher (revealed from the left up to the divider) */}
      <div className="pointer-events-none absolute inset-0" style={{ clipPath: "inset(0 calc(100% - var(--ba-pos)) 0 0)" }}>
        <Image src={pair.before.src} alt={pair.before.alt} fill sizes={sizes} priority={priority} className="object-cover" draggable={false} />
      </div>


      {/* divider + handle */}
      <div className="pointer-events-none absolute inset-y-0 z-10 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-silver-light to-transparent" style={{ left: "var(--ba-pos)" }} />
      <div
        ref={handle}
        role="slider"
        tabIndex={0}
        aria-label="Vergleich Vorher und Nachher"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={50}
        aria-valuetext={`${label} % Vorher sichtbar`}
        onKeyDown={onKey}
        className="absolute top-1/2 z-20 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center !rounded-full border border-white/70 bg-black/45 text-white backdrop-blur-md transition-[transform,background-color] duration-500 ease-[var(--ease-silk)] group-data-[dragging]:scale-90 group-data-[dragging]:bg-white/20 focus-visible:outline-offset-4"
        style={{ left: "var(--ba-pos)" }}
      >
        <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M9 6 3 12l6 6M15 6l6 6-6 6" />
        </svg>
      </div>
    </div>
      {/* labels below the frame — no text on the photographs */}
      <figcaption className="label mt-4 flex items-center justify-between text-[0.66rem] text-grey-300" aria-hidden>
        <span>← Vorher</span>
        <span className="h-px flex-1 mx-4 bg-white/15" />
        <span>Nachher →</span>
      </figcaption>
    </figure>
  );
}
