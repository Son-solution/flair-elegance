"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

/** Oversized price counter — motion: numbers roll up like a split-flap display. */
export function HerrenPriceTeaser() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const n = root.current!.querySelector<HTMLElement>(".hp-num")!;
        const o = { v: 0 };
        gsap.to(o, { v: 28, duration: 1.8, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 70%", once: true }, onUpdate: () => (n.textContent = String(Math.round(o.v))) });
        gsap.from(".hp-line", { scaleX: 0, transformOrigin: "left", duration: 1.4, ease: "expo.inOut", scrollTrigger: { trigger: root.current, start: "top 70%", once: true } });
      });
      return () => mm.revert();
    },
    { scope: root },
  );
  return (
    <section ref={root} className="bg-black section-y" aria-label="Herrenhaarschnitt Preis">
      <div className="container-x grid grid-cols-12 items-end gap-6">
        <p className="label col-span-12 text-grey-300 md:col-span-2">Preis</p>
        <div className="col-span-12 md:col-span-7">
          <p className="voice-herren leading-[0.8] text-white" style={{ fontSize: "clamp(7rem,24vw,22rem)" }}>
            <span className="text-[0.25em] align-top text-grey-300">ab </span>
            <span className="hp-num tabular">28</span>
            <span className="text-[0.35em]">€</span>
          </p>
          <span className="hp-line mt-6 block h-px w-full bg-white/40" />
          <p className="mt-6 uppercase tracking-[0.12em] text-silver-light">Waschen · Schneiden · Föhnen</p>
        </div>
        <div className="col-span-12 md:col-span-3">
          <Link href="/herren/preise" className="label inline-flex border border-white/30 px-6 py-4 text-white transition-colors hover:bg-white hover:text-black">
            Alle Preise →
          </Link>
        </div>
      </div>
    </section>
  );
}
