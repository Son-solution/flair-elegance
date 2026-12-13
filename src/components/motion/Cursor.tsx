"use client";

import { motion, useMotionValue, useSpring, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";

type Variant = "default" | "damen" | "herren";

/**
 * Desktop-only custom cursor (Framer Motion springs).
 * Elements opt in with data-cursor="Label" and data-cursor-variant="damen|herren".
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [variant, setVariant] = useState<Variant>("default");
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 520, damping: 42, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 520, damping: 42, mass: 0.4 });
  const tx = useSpring(x, { stiffness: 120, damping: 20, mass: 0.8 });
  const ty = useSpring(y, { stiffness: 120, damping: 20, mass: 0.8 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine) and (min-width: 900px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(fine.matches && !reduce.matches);
    update();
    fine.addEventListener("change", update);
    return () => fine.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("has-custom-cursor");

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const t = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-cursor], a, button, [role='button'], input, select, textarea, summary",
      );
      setHovering(!!t);
      setLabel(t?.dataset.cursor ?? null);
      const v = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor-variant]");
      setVariant((v?.dataset.cursorVariant as Variant) ?? "default");
    };
    const leave = () => setVisible(false);
    const down = () => setPressed(true);
    const up = () => setPressed(false);

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const size = label ? 104 : hovering ? 64 : variant === "herren" ? 34 : 40;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100]" style={{ opacity: visible ? 1 : 0 }}>
      {/* trailing halo / ring */}
      <motion.div
        className="absolute left-0 top-0 flex items-center justify-center"
        style={{ x: tx, y: ty, translateX: "-50%", translateY: "-50%" }}
        animate={{ width: size, height: size, scale: pressed ? 0.85 : 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
      >
        <div
          className={
            variant === "damen"
              ? "h-full w-full rounded-full bg-white/10 backdrop-blur-[2px] shadow-[0_0_40px_10px_rgba(255,255,255,0.08)]"
              : variant === "herren"
                ? "h-full w-full border border-silver/70"
                : "h-full w-full rounded-full border border-silver/50"
          }
          style={{ borderRadius: variant === "herren" ? 0 : "9999px", mixBlendMode: "difference" }}
        />
        <AnimatePresence>
          {label && (
            <motion.span
              key={label}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="label absolute text-[0.6rem] text-white"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
      {/* precise dot / crosshair */}
      <motion.div
        className="absolute left-0 top-0"
        style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
      >
        {variant === "herren" ? (
          <div className="relative h-3 w-3">
            <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white" />
            <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-white" />
          </div>
        ) : (
          <div className="h-1.5 w-1.5 rounded-full bg-white" style={{ borderRadius: 9999 }} />
        )}
      </motion.div>
    </div>
  );
}
