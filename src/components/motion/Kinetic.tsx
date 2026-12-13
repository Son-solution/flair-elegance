"use client";

import { useRef, type ElementType, type ReactNode, type CSSProperties } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP, MOTION_OK } from "@/lib/gsap";

type Mode = "rise" | "blur" | "razor" | "scramble";

/**
 * Kinetic headline (GSAP SplitText).
 * - rise: chars rise out of a mask (default, Startseite)
 * - blur: soft focus-pull per word (Damen)
 * - razor: lines cut in horizontally with clip-path (Herren)
 * - scramble: letters settle from random glyphs (FAQ, labels)
 */
export function KineticText({
  as: Tag = "h2",
  children,
  className = "",
  mode = "rise",
  delay = 0,
  onScroll = true,
  style,
}: {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  mode?: Mode;
  delay?: number;
  onScroll?: boolean;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        let split: SplitText | null = null;
        const trigger = onScroll ? { trigger: el, start: "top 88%", once: true } : undefined;
        // once the entrance has played, hand the text back to the browser: no stale
        // line breaks after font swaps or viewport changes, no wrapper divs left behind
        const onComplete = () => (split as SplitText | null)?.revert();

        const build = () => {
          if (mode === "rise") {
            split = SplitText.create(el, { type: "lines,chars", mask: "lines", linesClass: "kt-line" });
            return gsap.from(split.chars, {
              yPercent: 115,
              rotate: 6,
              duration: 1.4,
              ease: "expo.out",
              stagger: 0.025,
              delay,
              scrollTrigger: trigger,
              onComplete,
            });
          }
          if (mode === "blur") {
            split = SplitText.create(el, { type: "words" });
            return gsap.from(split.words, {
              opacity: 0,
              filter: "blur(14px)",
              y: 24,
              duration: 1.8,
              ease: "power3.out",
              stagger: 0.08,
              delay,
              scrollTrigger: trigger,
              onComplete,
            });
          }
          if (mode === "razor") {
            split = SplitText.create(el, { type: "lines", mask: "lines" });
            return gsap.from(split.lines, {
              xPercent: (i: number) => (i % 2 ? 40 : -40),
              clipPath: "inset(0 100% 0 0)",
              duration: 1.1,
              ease: "expo.inOut",
              stagger: 0.08,
              delay,
              scrollTrigger: trigger,
              onComplete,
            });
          }
          // scramble
          split = SplitText.create(el, { type: "chars" });
          const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
          const chars = split.chars as HTMLElement[];
          const finals = chars.map((c) => c.textContent ?? "");
          const state = { p: 0 };
          return gsap.to(state, {
            p: 1,
            duration: 1.1,
            delay,
            ease: "power2.out",
            scrollTrigger: trigger,
            onComplete,
            onUpdate: () => {
              chars.forEach((c, i) => {
                const settle = i / chars.length;
                c.textContent =
                  state.p > settle || finals[i] === " " ? finals[i] : glyphs[Math.floor(Math.random() * glyphs.length)];
              });
            },
          });
        };

        // measure lines only after the web fonts are in, otherwise lines are split
        // with fallback metrics and words collide once Bodoni/Jost swap in
        let anim: gsap.core.Tween | undefined;
        let cancelled = false;
        document.fonts.ready.then(() => {
          if (cancelled) return;
          anim = build();
          // background-clip:text does not reach split children: give each piece its own shine
          el.querySelectorAll(".text-silver-shine").forEach((parent) =>
            parent.querySelectorAll("div").forEach((d) => d.classList.add("text-silver-shine")),
          );
        });
        return () => {
          cancelled = true;
          anim?.scrollTrigger?.kill();
          anim?.kill();
          (split as SplitText | null)?.revert();
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className} style={style}>
      {children}
    </Tag>
  );
}

/** Paragraph whose words light up from grey to white while scrolling (scrubbed). */
export function ScrubWords({ children, className = "" }: { children: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const split = SplitText.create(ref.current!, { type: "words" });
        gsap.set(split.words, { opacity: 0.16 });
        const tl = gsap.to(split.words, {
          opacity: 1,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: { trigger: ref.current, start: "top 80%", end: "bottom 45%", scrub: true },
        });
        return () => {
          tl.scrollTrigger?.kill();
          split.revert();
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return (
    <p ref={ref} className={className}>
      {children}
    </p>
  );
}

/** Generic parallax layer. speed > 0 moves slower than scroll, < 0 faster. */
export function Parallax({
  children,
  speed = 0.2,
  className = "",
  rotate = 0,
}: {
  children: ReactNode;
  speed?: number;
  className?: string;
  rotate?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          ref.current,
          { yPercent: -speed * 50, rotate: -rotate },
          {
            yPercent: speed * 50,
            rotate,
            ease: "none",
            scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/** Fade/slide reveal for small UI groups (children staggered). */
export function Stagger({
  children,
  className = "",
  y = 40,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  y?: number;
  as?: ElementType;
}) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(ref.current!.children, {
          y,
          opacity: 0,
          duration: 1.2,
          stagger: 0.09,
          ease: "expo.out",
          scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

export function refreshScroll() {
  ScrollTrigger.refresh();
}
