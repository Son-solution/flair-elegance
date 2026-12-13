"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "@/lib/gsap";

/**
 * Infinite marquee (GSAP). Always moving; scroll velocity accelerates it
 * and scroll direction flips it.
 */
export function Marquee({
  children,
  speed = 40,
  reverse = false,
  className = "",
  repeat = 4,
  label,
}: {
  children: ReactNode;
  speed?: number;
  reverse?: boolean;
  className?: string;
  repeat?: number;
  /** Accessible text; the moving copies are hidden from assistive tech. */
  label?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const dir = reverse ? 1 : -1;
        gsap.set(track.current, { xPercent: reverse ? -50 : 0 });
        const tween = gsap.to(track.current, {
          xPercent: reverse ? 0 : -50,
          ease: "none",
          duration: speed,
          repeat: -1,
        });
        let base = 1;
        const st = ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const v = self.getVelocity();
            base = v < 0 ? -1 : 1;
            const boost = Math.min(Math.abs(v) / 250, 5);
            gsap.to(tween, {
              timeScale: base * (1 + boost) * (dir === -1 ? 1 : 1),
              duration: 0.25,
              overwrite: true,
              onComplete: () => {
                gsap.to(tween, { timeScale: base, duration: 1.2, ease: "power2.out" });
              },
            });
          },
        });
        const io = new IntersectionObserver(([e]) => (e.isIntersecting ? tween.resume() : tween.pause()));
        if (root.current) io.observe(root.current);
        return () => {
          st.kill();
          io.disconnect();
        };
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [speed, reverse] },
  );

  return (
    <div ref={root} className={`overflow-hidden ${className}`}>
      {label && <span className="sr-only">{label}</span>}
      <div ref={track} className="marquee-track" aria-hidden>
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0">
            {Array.from({ length: repeat }).map((_, i) => (
              <div key={i} className="flex shrink-0 items-center">
                {children}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
