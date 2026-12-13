"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { hoursSummary, openingHours, site } from "@/lib/site";
import { OpenStatus, LiveClock } from "@/components/layout/OpenStatus";
import { MagneticButton } from "@/components/motion/Button";
import { KineticText } from "@/components/motion/Kinetic";

/**
 * Besuch — motion concept "Clockwork". A slow rotating dial with the
 * opening hours drawn as silver arcs, ticking seconds, and a route line
 * that draws itself towards the address.
 */
export function Visit() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.to(".vs-dial", { rotate: 360, duration: 240, ease: "none", repeat: -1 });
        gsap.fromTo(".vs-route", { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "top 70%", end: "bottom 60%", scrub: true } });
        gsap.from(".vs-arc", { strokeDashoffset: 1, duration: 2, stagger: 0.12, ease: "expo.inOut", scrollTrigger: { trigger: root.current, start: "top 70%", once: true } });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  // Arcs: 24h dial, one ring per opening day.
  const arcs = openingHours.filter((d) => d.open);
  const toAngle = (t: string) => {
    const [h, m] = t.split(":").map(Number);
    return ((h + m / 60) / 24) * 360 - 90;
  };
  const arcPath = (r: number, a1: number, a2: number) => {
    const p = (a: number) => [200 + r * Math.cos((a * Math.PI) / 180), 200 + r * Math.sin((a * Math.PI) / 180)];
    const [x1, y1] = p(a1);
    const [x2, y2] = p(a2);
    return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${a2 - a1 > 180 ? 1 : 0} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
  };

  return (
    <section ref={root} className="relative overflow-hidden bg-charcoal-900 section-y" aria-labelledby="besuch-titel">
      <div className="container-x grid items-center gap-20 lg:grid-cols-12">
        <div className="relative mx-auto w-full max-w-[520px] lg:col-span-5">
          <svg viewBox="0 0 400 400" className="w-full" role="img" aria-label="Öffnungszeiten als Zifferblatt">
            <g className="vs-dial origin-center" style={{ transformBox: "fill-box" }}>
              {Array.from({ length: 96 }).map((_, i) => (
                <line
                  key={i}
                  x1="200"
                  y1={i % 4 === 0 ? 8 : 14}
                  x2="200"
                  y2="20"
                  stroke={i % 4 === 0 ? "#c8c8c8" : "#4a4a4a"}
                  strokeWidth={i % 4 === 0 ? 1.2 : 0.8}
                  transform={`rotate(${i * 3.75} 200 200)`}
                />
              ))}
            </g>
            {arcs.map((d, i) => (
              <path
                key={d.day}
                className="vs-arc"
                d={arcPath(150 - i * 16, toAngle(d.open!), toAngle(d.close!))}
                fill="none"
                stroke={i === arcs.length - 1 ? "#8a8a8a" : "#e6e6e6"}
                strokeWidth="2"
                pathLength={1}
                strokeDasharray="1"
              />
            ))}
            {arcs.map((d, i) => (
              <text key={`t${d.day}`} x={200 - (150 - i * 16) - 2} y="204" textAnchor="end" className="fill-grey-400 text-[9px] uppercase tracking-[0.2em]" style={{ fontFamily: "var(--font-sans)" }}>
                {d.short}
              </text>
            ))}
            <circle cx="200" cy="200" r="58" fill="none" stroke="#2a2a2a" />
          </svg>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <LiveClock className="font-display text-3xl text-white" />
            <span className="label mt-2 text-[0.55rem] text-grey-300">Wiesbaden</span>
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="label mb-6 text-grey-300">Besuch</p>
          <KineticText as="h2" mode="rise" className="font-display display-address text-white">
            <span id="besuch-titel">
              <span className="nobr">Heinrich-Zille-Straße</span> <span className="italic text-silver">25</span>
            </span>
          </KineticText>
          <p className="lead mt-6 text-silver-light">
            {site.address.zip} {site.address.city}-{site.address.district}
          </p>
          <svg viewBox="0 0 600 40" className="my-12 h-10 w-full max-w-xl" aria-hidden>
            <path className="vs-route" d="M0 30 C 120 30, 140 8, 260 10 S 420 34, 520 18 L 590 18" fill="none" stroke="#c8c8c8" strokeWidth="1" pathLength={1} strokeDasharray="1" strokeDashoffset="0" />
            <circle cx="590" cy="18" r="4" fill="#fafafa" />
          </svg>
          <dl className="grid max-w-xl grid-cols-1 gap-x-10 gap-y-4 text-sm sm:grid-cols-2">
            {hoursSummary.map((h) => (
              <div key={h.days} className="flex justify-between border-b border-white/10 pb-3 sm:block">
                <dt className="text-grey-300">{h.days}</dt>
                <dd className="tabular text-white">{h.time}</dd>
              </div>
            ))}
          </dl>
          <OpenStatus className="label mt-8 text-white" />
          <div className="mt-12 flex flex-wrap items-center gap-6">
            <MagneticButton href={site.google.mapsUrl} external variant="circle" cursor="Route">
              Route
            </MagneticButton>
            <MagneticButton href={site.phone.href} external>
              Anrufen · {site.phone.display}
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
