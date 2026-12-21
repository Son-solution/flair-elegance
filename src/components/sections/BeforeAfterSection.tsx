"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { KineticText } from "@/components/motion/Kinetic";
import { BeforeAfterSlider } from "./BeforeAfterSlider";
import type { BeforeAfterPair } from "@/lib/types";

/**
 * „Die Kunst der Verwandlung“ — editorial before/after section.
 * Public builds only ever receive verified pairs (see getBeforeAfterPairs).
 * `review` = local development preview of unconfirmed pairs: clearly marked,
 * never part of a production build.
 */
export function BeforeAfterSection({ pairs, review = false, serviceNames = {} }: { pairs: BeforeAfterPair[]; review?: boolean; serviceNames?: Record<string, string> }) {
  const [i, setI] = useState(0);
  if (!pairs.length) return null;
  const pair = pairs[Math.min(i, pairs.length - 1)];
  const go = (d: number) => setI((v) => (v + d + pairs.length) % pairs.length);

  return (
    <section className="relative overflow-hidden bg-black section-y" aria-labelledby="verwandlung-titel">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="label mb-6 text-grey-300">Vorher &amp; Nachher</p>
          <KineticText as="h2" mode="blur" className="font-display display-l text-white">
            <span id="verwandlung-titel">
              Die Kunst der <em className="text-silver-shine">Verwandlung</em>
            </span>
          </KineticText>
          <p className="mt-8 max-w-md leading-relaxed text-grey-300">
            Echte Ergebnisse aus unserem Salon. Ziehen Sie die Linie nach links oder rechts, um Vorher und Nachher zu vergleichen.
          </p>

          {review && (
            <div className="mt-8 max-w-md border border-white/25 bg-white/[0.04] p-5 text-sm leading-relaxed text-grey-300" role="note">
              <p className="label mb-2 text-white">Nicht freigegeben · nur lokale Vorschau</p>
              <p>
                Status: <span className="text-white">{pair.status === "pending" ? "wahrscheinlich passend – Bestätigung nötig" : "möglicher Kandidat – unsicher"}</span>
              </p>
              <p className="mt-2">{pair.note}</p>
              <p className="mt-2 text-grey-400">Diese Vorschau erscheint nicht im Produktions-Build.</p>
            </div>
          )}

          {pairs.length > 1 && (
            <div className="mt-10 flex items-center gap-6">
              <button type="button" onClick={() => go(-1)} className="hit label text-grey-300 transition-colors hover:text-white" aria-label="Vorheriger Vergleich">
                ← Zurück
              </button>
              <ol className="flex gap-3" aria-label="Vergleiche">
                {pairs.map((p, k) => (
                  <li key={p.id}>
                    <button
                      type="button"
                      onClick={() => setI(k)}
                      aria-current={k === i ? "true" : undefined}
                      aria-label={`Vergleich ${k + 1}`}
                      className={`hit label tabular transition-colors ${k === i ? "text-white" : "text-grey-400 hover:text-white"}`}
                    >
                      {String(k + 1).padStart(2, "0")}
                    </button>
                  </li>
                ))}
              </ol>
              <button type="button" onClick={() => go(1)} className="hit label text-grey-300 transition-colors hover:text-white" aria-label="Nächster Vergleich">
                Weiter →
              </button>
            </div>
          )}
          {pair.serviceId && serviceNames[pair.serviceId] && <p className="label mt-8 text-grey-400">Leistung · {serviceNames[pair.serviceId]}</p>}
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={pair.id}
              initial={{ opacity: 0, clipPath: "inset(0 0 0 100%)" }}
              animate={{ opacity: 1, clipPath: "inset(0 0 0 0%)" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: [0.87, 0, 0.13, 1] }}
              className="mx-auto max-w-[560px]"
            >
              <BeforeAfterSlider pair={pair} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
