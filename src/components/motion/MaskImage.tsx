"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { isClientImage, toneClass, type SiteImage, type ToneMode } from "@/lib/images";
import { site } from "@/lib/site";

type Reveal = "curtain" | "curve" | "slices" | "iris" | "none";

/**
 * Cinematic image: masked reveal on enter, scroll parallax inside the frame
 * and a continuous slow drift so imagery is never static.
 */
export function MaskImage({
  image,
  reveal = "curtain",
  className = "",
  sizes = "(min-width: 900px) 50vw, 100vw",
  priority = false,
  parallax = 12,
  drift = true,
  tag = true,
  cursor,
  imgClassName = "",
  tone = "mono",
}: {
  image: SiteImage;
  reveal?: Reveal;
  className?: string;
  sizes?: string;
  priority?: boolean;
  parallax?: number;
  drift?: boolean;
  tag?: boolean;
  cursor?: string;
  imgClassName?: string;
  /** colour treatment; colour files only — genuine b/w photos always stay monochrome */
  tone?: ToneMode;
}) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const inner = el.querySelector(".mi-inner");
        const st = { trigger: el, start: "top 85%", once: true };
        if (reveal === "curtain") {
          gsap.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "expo.inOut", scrollTrigger: st });
          gsap.from(inner, { scale: 1.35, duration: 2.2, ease: "expo.out", scrollTrigger: st });
        } else if (reveal === "curve") {
          gsap.fromTo(el, { clipPath: "ellipse(0% 0% at 50% 100%)" }, { clipPath: "ellipse(150% 150% at 50% 100%)", duration: 2.2, ease: "power3.inOut", scrollTrigger: st });
          gsap.from(inner, { scale: 1.25, filter: "blur(10px)", duration: 2.4, ease: "power3.out", scrollTrigger: st });
        } else if (reveal === "iris") {
          gsap.fromTo(el, { clipPath: "circle(0% at 50% 50%)" }, { clipPath: "circle(75% at 50% 50%)", duration: 1.8, ease: "expo.inOut", scrollTrigger: st });
        } else if (reveal === "slices") {
          const bars = el.querySelectorAll(".mi-slice");
          gsap.to(bars, { scaleY: 0, duration: 1.1, ease: "expo.inOut", stagger: { each: 0.07, from: "start" }, scrollTrigger: st });
          gsap.from(inner, { scale: 1.2, duration: 1.8, ease: "expo.out", scrollTrigger: st });
        }
        if (parallax) {
          gsap.fromTo(
            el.querySelector(".mi-par"),
            { yPercent: -parallax / 2 },
            { yPercent: parallax / 2, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
          );
        }
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className={`relative overflow-hidden bg-charcoal-900 ${className}`} data-cursor={cursor}>
      <div className="mi-par absolute inset-[-8%]">
        <div className={`mi-inner absolute inset-0 ${drift ? "drift" : ""}`}>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes={sizes}
            priority={priority}
            className={`object-cover ${toneClass(image, tone)} ${imgClassName}`}
          />
        </div>
      </div>
      {reveal === "slices" && (
        <div aria-hidden className="pointer-events-none absolute inset-0 flex motion-reduce:hidden">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="mi-slice h-full flex-1 origin-top bg-black" />
          ))}
        </div>
      )}
      {tag && site.previewMode && !isClientImage(image) && <PlaceholderTag />}
    </div>
  );
}

export function PlaceholderTag({ className = "" }: { className?: string }) {
  return (
    <span
      className={`label pointer-events-none absolute bottom-3 left-3 z-10 bg-black/55 px-2 py-1 !text-[0.55rem] !tracking-[0.2em] text-silver backdrop-blur-sm ${className}`}
    >
      Platzhalterbild
    </span>
  );
}
