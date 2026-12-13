"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { site } from "@/lib/site";

/**
 * GDPR: Google Maps is loaded only after an explicit click.
 * Before that, an abstract monochrome "map" with a pulsing marker.
 */
export function MapConsent() {
  const [ok, setOk] = useState(false);
  const q = encodeURIComponent(`${site.address.street}, ${site.address.zip} ${site.address.city}`);

  if (ok) {
    return (
      <iframe
        title="Karte: Heinrich-Zille-Straße 25, Wiesbaden"
        src={`https://www.google.com/maps?q=${q}&output=embed`}
        className="h-full w-full grayscale invert-[0.92] contrast-[0.9]"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-charcoal-900">
      <svg aria-hidden viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        {Array.from({ length: 18 }).map((_, i) => (
          <motion.path
            key={i}
            d={`M ${-50 + i * 55} -20 C ${100 + i * 40} ${200 - i * 6}, ${i * 50} ${380 + i * 5}, ${120 + i * 45} 640`}
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth={i % 5 === 0 ? 2 : 0.8}
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2.4, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}
        {Array.from({ length: 10 }).map((_, i) => (
          <line key={`h${i}`} x1="0" x2="800" y1={40 + i * 60} y2={60 + i * 52} stroke="rgba(255,255,255,0.05)" />
        ))}
      </svg>
      <div className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 text-center">
        <span className="relative mx-auto block h-4 w-4 !rounded-full bg-white" style={{ animation: "pulse-dot 2.4s ease-in-out infinite" }} />
        <p className="label nobr mt-4 text-white">{site.address.street}</p>
      </div>
      <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-4 bg-gradient-to-t from-black to-transparent p-6 md:flex-row md:items-end md:justify-between">
        <p className="max-w-sm text-xs leading-relaxed text-grey-300">
          Mit Klick auf „Karte laden“ wird Google Maps geladen. Dabei werden Daten (u. a. Ihre IP-Adresse) an Google übertragen.
        </p>
        <button type="button" onClick={() => setOk(true)} className="label shrink-0 bg-white px-6 py-4 text-black">
          Karte laden
        </button>
      </div>
    </div>
  );
}
