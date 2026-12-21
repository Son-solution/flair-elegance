"use client";

import { AnimatePresence, motion } from "motion/react";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { mainNav, legalNav, type NavItem } from "@/lib/site";
import { useLenis } from "./SmoothScroll";
import { ScrollTrigger } from "@/lib/gsap";

const flat = (items: NavItem[], parent?: string): { href: string; label: string }[] =>
  items.flatMap((i) => [
    { href: i.href, label: parent ? `${parent} — ${i.label}` : i.label },
    ...(i.children ? flat(i.children, i.label) : []),
  ]);
const labels = new Map(flat([...mainNav, ...legalNav]).map((i) => [i.href, i.label]));
const normalise = (p: string) => (p.length > 1 ? p.replace(/\/$/, "") : p);

type Phase = "idle" | "cover" | "reveal";

/**
 * Page transitions (Framer Motion). Internal links are intercepted:
 * a black curtain with a travelling silver hairline covers the page, the
 * destination title types in, the route changes, then the curtain lifts.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const lenis = useLenis();
  const [phase, setPhase] = useState<Phase>("idle");
  const [target, setTarget] = useState<string>("");
  const pending = useRef<string | null>(null);
  // navigation must never depend on an animation event alone: whichever comes
  // first — the curtain reporting "complete" or this fallback — pushes the route once
  const pushed = useRef(false);
  const go = useCallback(() => {
    if (pushed.current || !pending.current) return;
    pushed.current = true;
    router.push(pending.current, { scroll: false });
  }, [router]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download") || a.dataset.noTransition !== undefined) return;
      const href = a.getAttribute("href");
      if (!href || href.startsWith("#") || /^(mailto|tel|https?):/.test(href)) return;
      const url = new URL(href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (normalise(url.pathname) === normalise(window.location.pathname)) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      e.preventDefault();
      e.stopPropagation();
      pending.current = url.pathname + url.search + url.hash;
      pushed.current = false;
      setTarget(labels.get(normalise(url.pathname)) ?? "");
      setPhase("cover");
      window.setTimeout(go, 1200);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [go]);

  // When the new route has rendered, lift the curtain.
  useEffect(() => {
    if (phase !== "cover" || !pending.current) return;
    if (normalise(pathname) === normalise(pending.current.split(/[?#]/)[0])) {
      lenis?.scrollTo(0, { immediate: true, force: true });
      window.scrollTo(0, 0);
      requestAnimationFrame(() => ScrollTrigger.refresh());
      pending.current = null;
       
      setPhase("reveal");
    }
  }, [pathname, phase, lenis]);

  return (
    <>
      {children}
      <AnimatePresence>
        {phase !== "idle" && (
          <motion.div
            key="curtain"
            aria-hidden
            className="fixed inset-0 z-[95] flex items-end overflow-hidden bg-ink"
            initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
            animate={
              phase === "cover"
                ? { clipPath: "inset(0% 0% 0% 0%)" }
                : { clipPath: "inset(0% 0% 100% 0%)" }
            }
            transition={{ duration: phase === "cover" ? 0.75 : 0.9, ease: [0.87, 0, 0.13, 1] }}
            onAnimationComplete={() => {
              if (phase === "cover") go();
              else if (phase === "reveal") setPhase("idle");
            }}
          >
            <motion.span
              className="absolute left-0 top-1/2 h-px w-full origin-left bg-[linear-gradient(90deg,transparent,#e6e6e6,transparent)]"
              initial={{ scaleX: 0, opacity: 1 }}
              animate={{ scaleX: 1, opacity: phase === "reveal" ? 0 : 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            />
            <div className="container-x relative w-full pb-[8vh]">
              <motion.p
                className="label mb-4 text-grey-300"
                initial={{ opacity: 0 }}
                animate={{ opacity: phase === "cover" ? 1 : 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
              >
                Flair and Elegance
              </motion.p>
              <div className="overflow-hidden pb-[0.18em]">
                <motion.p
                  className="font-display display-xl italic text-white"
                  initial={{ y: "110%" }}
                  animate={{ y: phase === "cover" ? "0%" : "-110%" }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: phase === "cover" ? 0.25 : 0 }}
                >
                  {target}
                </motion.p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
