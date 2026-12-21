"use client";

import Image from "next/image";
import { useId, useRef } from "react";
import { gsap, SplitText, useGSAP, MOTION_OK, ScrollTrigger } from "@/lib/gsap";
import type { SiteImage } from "@/lib/images";
import { onIntroDone } from "@/components/motion/Intro";
import { AmbientLight } from "@/components/motion/Ambient";
import { PlaceholderTag } from "@/components/motion/MaskImage";

/**
 * Hero for the two worlds and their sub-pages.
 *
 * Damen — "Liquid": the photograph breathes through an animated SVG
 * displacement (turbulence), the title focus-pulls word by word, a silver
 * hair-curve draws across.
 *
 * Herren — "Razor": the photograph is cut in by vertical blades, the
 * uppercase title slices in line by line, a horizontal razor line scans,
 * and a fine engineering grid frames everything.
 */
export function WorldHero({
  audience,
  eyebrow,
  title,
  intro,
  image,
  compact = false,
  index,
}: {
  audience: "damen" | "herren";
  eyebrow: string;
  title: string;
  intro?: string;
  image: SiteImage;
  compact?: boolean;
  index?: string;
}) {
  const root = useRef<HTMLElement>(null);
  const fid = useId().replace(/:/g, "");
  const damen = audience === "damen";

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const title = root.current!.querySelector<HTMLElement>(".wh-title")!;
        const tl = gsap.timeline({ paused: true });
        let split: SplitText;
        if (damen) {
          split = SplitText.create(title, { type: "words" });
          tl.from(".wh-img", { scale: 1.25, filter: "blur(20px)", opacity: 0, duration: 2.4, ease: "power3.out" }, 0)
            .from(split.words, { opacity: 0, filter: "blur(16px)", y: 30, duration: 1.8, ease: "power3.out", stagger: 0.12 }, 0.3)
            .fromTo(".wh-curve", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 3, ease: "power2.inOut" }, 0.2);
          // liquid displacement breathing
          const turb = root.current!.querySelector("feTurbulence");
          const disp = root.current!.querySelector("feDisplacementMap");
          if (turb && disp) {
            gsap.fromTo(disp, { attr: { scale: 60 } }, { attr: { scale: 14 }, duration: 3, ease: "power2.out" });
            // Breathing: an SVG turbulence filter is recomputed on the main thread whenever
            // it changes, so the attribute is written at ~20 fps (imperceptible over a 9 s
            // cycle) and only while the hero is on screen.
            const f = { x: 0.004, y: 0.009 };
            let last = 0;
            const breath = gsap.to(f, {
              x: 0.006,
              y: 0.012,
              duration: 9,
              ease: "sine.inOut",
              yoyo: true,
              repeat: -1,
              onUpdate: () => {
                const now = performance.now();
                if (now - last < 50) return;
                last = now;
                turb.setAttribute("baseFrequency", `${f.x.toFixed(5)} ${f.y.toFixed(5)}`);
              },
            });
            ScrollTrigger.create({ trigger: root.current, start: "top bottom", end: "bottom top", onToggle: (self) => (self.isActive ? breath.play() : breath.pause()) });
          }
        } else {
          split = SplitText.create(title, { type: "lines", mask: "lines" });
          tl.to(".wh-blade", { scaleY: 0, duration: 1.1, ease: "expo.inOut", stagger: 0.06 }, 0)
            .from(".wh-img", { scale: 1.15, duration: 1.8, ease: "expo.out" }, 0.1)
            .from(split.lines, { xPercent: -30, clipPath: "inset(0 100% 0 0)", duration: 1.1, ease: "expo.inOut", stagger: 0.08 }, 0.35)
            .from(".wh-grid line", { scale: 0, transformOrigin: "0 0", duration: 1.2, ease: "expo.inOut", stagger: 0.03 }, 0.1);
        }
        tl.from(".wh-meta", { y: 20, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out" }, 0.6);
        // entrance done → restore native text so line breaks follow fonts/viewport changes
        tl.eventCallback("onComplete", () => split.revert());
        const stop = onIntroDone(() => tl.play());

        gsap.to(".wh-par", {
          yPercent: 18,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to(".wh-copy", {
          yPercent: -30,
          opacity: 0.2,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
        return () => {
          stop();
          split.revert();
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className={`relative overflow-hidden bg-ink ${compact ? "h-[78svh] min-h-[560px]" : "h-[100svh] min-h-[640px]"}`}
      data-cursor-variant={audience}
    >
      <div className="wh-par absolute inset-0">
        <div className="wh-img absolute inset-0">
          <div className={`drift absolute inset-0 ${damen ? "" : "[animation-duration:44s]"}`}>
            <div className="absolute inset-0" style={damen ? { filter: `url(#liquid-${fid})` } : undefined}>
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
              sizes="100vw"
              className={`object-cover grayscale ${damen ? "brightness-[0.68]" : "brightness-[0.55] contrast-[1.2]"}`}
              style={{ objectPosition: "50% 30%" }}
            />
            </div>
          </div>
        </div>
      </div>
      {damen ? (
        <>
          <svg aria-hidden className="absolute h-0 w-0">
            <filter id={`liquid-${fid}`} x="-10%" y="-10%" width="120%" height="120%">
              <feTurbulence type="fractalNoise" baseFrequency="0.004 0.009" numOctaves="2" seed="4" />
              <feDisplacementMap in="SourceGraphic" scale="14" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </svg>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/40" />
          <AmbientLight intensity={0.12} size={60} />
          <svg aria-hidden viewBox="0 0 1440 900" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full max-md:opacity-40">
            <path
              className="wh-curve"
              d="M -20 872 C 260 846, 460 884, 720 770 S 1020 380, 1180 470 S 1420 300, 1480 180"
              fill="none"
              stroke="url(#wh-silver)"
              strokeWidth="1.2"
              pathLength={1}
              strokeDasharray="1"
            />
            <defs>
              <linearGradient id="wh-silver" x1="0" x2="1">
                <stop offset="0" stopColor="#6e6e6e" />
                <stop offset="0.5" stopColor="#f5f5f5" />
                <stop offset="1" stopColor="#8c8c8c" />
              </linearGradient>
            </defs>
          </svg>
        </>
      ) : (
        <>
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-black/10" />
          <div aria-hidden className="pointer-events-none absolute inset-0 flex motion-reduce:hidden">
            {Array.from({ length: 7 }).map((_, i) => (
              <span key={i} className="wh-blade h-full flex-1 origin-bottom bg-ink" />
            ))}
          </div>
          <svg aria-hidden className="wh-grid pointer-events-none absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100">
            {[16.66, 33.33, 50, 66.66, 83.33].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="100" stroke="rgba(255,255,255,0.07)" strokeWidth="0.06" vectorEffect="non-scaling-stroke" />
            ))}
            {[25, 75].map((y) => (
              <line key={y} x1="0" y1={y} x2="100" y2={y} stroke="rgba(255,255,255,0.07)" strokeWidth="0.06" vectorEffect="non-scaling-stroke" />
            ))}
          </svg>
          <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent" style={{ animation: "razor-scan 5s linear infinite" }} />
        </>
      )}

      <div className="wh-copy container-x relative z-10 flex h-full flex-col justify-end pb-[10vh]">
        <div className="wh-meta mb-6 flex items-center gap-6 md:mb-9">
          {index && <span className="label tabular text-grey-300">{index}</span>}
          <p className="label text-silver">{eyebrow}</p>
        </div>
        <h1
          className={`wh-title max-w-[14ch] text-white ${damen ? "font-display display-xl italic" : "voice-herren display-xl"} ${compact ? "" : "md:text-[clamp(3.6rem,min(9vw,17svh),9.5rem)]"}`}
        >
          {title}
        </h1>
        {intro && <p className="wh-meta lead mt-8 max-w-xl text-silver-light/90">{intro}</p>}
      </div>
      <PlaceholderTag className="!left-auto !right-3" />
    </section>
  );
}
