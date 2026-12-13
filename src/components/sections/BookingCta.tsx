"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { Marquee } from "@/components/motion/Marquee";
import { MagneticButton } from "@/components/motion/Button";

/**
 * Closing call to action. Motion concept: "Silver flood" — a giant
 * outlined headline fills with silver as it scrolls into place, while a
 * reversed marquee keeps moving behind it.
 */
export function BookingCta({
  href = "/termin-buchen",
  title = "Termin buchen",
  eyebrow = "Wir freuen uns auf Sie",
  tone = "neutral",
}: {
  href?: string;
  title?: string;
  eyebrow?: string;
  tone?: "neutral" | "damen" | "herren";
}) {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          ".cta-fill",
          { clipPath: "inset(0 100% 0 0)" },
          { clipPath: "inset(0 0% 0 0)", ease: "none", scrollTrigger: { trigger: root.current, start: "top 75%", end: "center 45%", scrub: true } },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );
  const headline = tone === "herren" ? "voice-herren" : "font-display italic";
  return (
    <section ref={root} className="relative overflow-hidden bg-ink section-y" aria-label={title}>
      <Marquee speed={70} reverse className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 opacity-[0.06]" repeat={3}>
        <span className="font-display whitespace-nowrap pr-16 text-[18vw] leading-none text-white">Flair and Elegance —</span>
      </Marquee>
      <div className="container-x relative text-center">
        <p className="label mb-10 text-grey-300">{eyebrow}</p>
        <Link href={href} className="group relative inline-block" data-cursor="Buchen">
          <span className={`${headline} display-xxl block text-transparent [-webkit-text-stroke:1px_rgba(230,230,230,0.55)]`}>{title}</span>
          <span aria-hidden className={`cta-fill ${headline} display-xxl absolute inset-0 block text-silver-shine`}>
            {title}
          </span>
        </Link>
        <div className="mt-14 flex flex-wrap items-center justify-center gap-6">
          <MagneticButton href={href} variant="solid">
            Online-Terminbuchung
          </MagneticButton>
          <MagneticButton href="tel:+4961125402" external>
            0611 25402
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
