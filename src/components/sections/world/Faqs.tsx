"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { FaqItem } from "@/lib/types";

/**
 * Damen / FAQ — "Index & answer".
 * Questions on the left as a large serif index; the answer panel on the
 * right focus-pulls in (blur → sharp). On mobile: stacked disclosure.
 */
export function DamenFaq({ items }: { items: FaqItem[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="bg-black section-y" data-cursor-variant="damen">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <ol className="lg:col-span-7" role="tablist" aria-orientation="vertical" aria-label="Häufige Fragen">
          {items.map((it, i) => (
            <li key={it.question} className="border-b border-white/10">
              <button
                type="button"
                role="tab"
                id={`dq-${i}`}
                aria-selected={active === i}
                aria-controls={`da-${i}`}
                onClick={() => setActive(i)}
                onPointerEnter={() => window.matchMedia("(pointer: fine)").matches && setActive(i)}
                className="group flex w-full items-baseline gap-6 py-6 text-left"
              >
                <span className="label w-8 shrink-0 text-grey-400 tabular">{String(i + 1).padStart(2, "0")}</span>
                <span className={`font-display text-[clamp(1.3rem,2.4vw,2.2rem)] leading-tight transition-all duration-700 ${active === i ? "translate-x-2 italic text-white" : "text-grey-300 group-hover:text-silver-light"}`}>
                  {it.question}
                </span>
              </button>
              {/* mobile answer */}
              <AnimatePresence initial={false}>
                {active === i && (
                  <motion.div
                    className="overflow-hidden lg:hidden"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="pb-8 pl-14 leading-relaxed text-silver-light">{it.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          ))}
        </ol>
        <div className="hidden lg:col-span-4 lg:col-start-9 lg:block">
          <div className="sticky top-32 min-h-[320px] border-l border-white/15 pl-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                id={`da-${active}`}
                role="tabpanel"
                aria-labelledby={`dq-${active}`}
                initial={{ opacity: 0, filter: "blur(12px)", y: 20 }}
                animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                exit={{ opacity: 0, filter: "blur(12px)", y: -12 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="font-display mb-6 text-7xl italic text-white/15 tabular">{String(active + 1).padStart(2, "0")}</p>
                <p className="lead text-silver-light">{items[active].answer}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Herren / FAQ — "Line-cut accordion".
 * Strict grid; a razor line sweeps across the row as it opens, the plus
 * sign rotates into a cross.
 */
export function HerrenFaq({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="bg-charcoal-900 section-y" data-cursor-variant="herren">
      <div className="container-x">
        <ul className="border-t border-white/30">
          {items.map((it, i) => {
            const isOpen = open === i;
            return (
              <li key={it.question} className="relative border-b border-white/15">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`ha-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="grid w-full grid-cols-12 items-center gap-4 py-7 text-left"
                >
                  <span className="label col-span-2 text-grey-300 tabular md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                  <span className="col-span-8 text-base font-medium uppercase tracking-[0.04em] text-white md:col-span-10 md:text-xl">{it.question}</span>
                  <span aria-hidden className={`relative col-span-2 ml-auto h-5 w-5 transition-transform duration-500 md:col-span-1 ${isOpen ? "rotate-45" : ""}`}>
                    <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white" />
                    <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-white" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`ha-${i}`}
                      className="overflow-hidden"
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.6, ease: [0.87, 0, 0.13, 1] }}
                    >
                      <p className="grid grid-cols-12 gap-4 pb-8">
                        <span className="col-span-10 col-start-3 max-w-2xl leading-relaxed text-grey-300 md:col-span-8 md:col-start-2">{it.answer}</span>
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
                <motion.span
                  aria-hidden
                  className="absolute bottom-0 left-0 h-px w-full origin-left bg-white"
                  initial={false}
                  animate={{ scaleX: isOpen ? 1 : 0 }}
                  transition={{ duration: 0.8, ease: [0.87, 0, 0.13, 1] }}
                />
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
