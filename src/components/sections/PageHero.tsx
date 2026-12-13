"use client";

import { useRef, type ReactNode } from "react";
import { gsap, SplitText, useGSAP, MOTION_OK } from "@/lib/gsap";
import type { SiteImage } from "@/lib/images";
import { MaskImage } from "@/components/motion/MaskImage";
import { AmbientLight } from "@/components/motion/Ambient";
import { onIntroDone } from "@/components/motion/Intro";

/**
 * Editorial hero for the shared pages. Oversized title rises out of a
 * mask char by char, a silver hairline draws under it; an optional image
 * opens with an iris and floats on its own parallax layer.
 */
export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  children,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  image?: SiteImage;
  children?: ReactNode;
  align?: "left" | "center";
}) {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const split = SplitText.create(root.current!.querySelector(".ph-title")!, { type: "lines,chars", mask: "lines" });
        const tl = gsap.timeline({ paused: true });
        tl.from(split.chars, { yPercent: 120, duration: 1.5, ease: "expo.out", stagger: 0.03 })
          .from(".ph-rule", { scaleX: 0, duration: 1.6, ease: "expo.inOut" }, 0.1)
          .from(".ph-meta", { y: 24, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out" }, 0.4);
        // entrance done → restore native text so line breaks follow fonts/viewport changes
        tl.eventCallback("onComplete", () => split.revert());
        const stop = onIntroDone(() => tl.play());
        gsap.to(".ph-img", { yPercent: -18, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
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
    <section ref={root} className="relative overflow-hidden bg-ink pb-20 pt-[calc(var(--header-h)+12vh)] md:pb-28">
      <AmbientLight intensity={0.1} />
      <div className={`container-x relative grid items-end gap-12 ${image ? "lg:grid-cols-12" : ""} ${align === "center" ? "text-center" : ""}`}>
        <div className={image ? "lg:col-span-8" : ""}>
          <p className="ph-meta label mb-8 text-silver xl:mb-10">{eyebrow}</p>
          <h1 className="ph-title font-display display-xl text-white">{title}</h1>
          <span className={`ph-rule hairline mt-10 block w-full max-w-3xl origin-left ${align === "center" ? "mx-auto" : ""}`} />
          {intro && <div className={`ph-meta lead mt-10 max-w-2xl text-grey-300 ${align === "center" ? "mx-auto" : ""}`}>{intro}</div>}
          {children && <div className="ph-meta mt-10">{children}</div>}
        </div>
        {image && (
          <div className="ph-img lg:col-span-4">
            <MaskImage image={image} reveal="iris" className="aspect-[3/4] w-full" sizes="(min-width: 1024px) 30vw, 100vw" priority />
          </div>
        )}
      </div>
    </section>
  );
}
