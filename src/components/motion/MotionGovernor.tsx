"use client";

import { useEffect } from "react";

const SELECTOR = ".drift, .light-sweep, .float-slow";

/**
 * Keeps continuous ambient motion cheap:
 * - ambient loops (slow image drift, light sweeps, floats) only run while they
 *   are on or near the screen — off-screen ones are paused (data-off)
 * - every CSS animation pauses while the tab is hidden (GSAP pauses on its own,
 *   its ticker runs on requestAnimationFrame)
 */
export function MotionGovernor() {
  useEffect(() => {
    const html = document.documentElement;
    const onVis = () => html.classList.toggle("tab-hidden", document.hidden);
    document.addEventListener("visibilitychange", onVis);
    onVis();

    if (!("IntersectionObserver" in window)) return () => document.removeEventListener("visibilitychange", onVis);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) e.target.toggleAttribute("data-off", !e.isIntersecting);
      },
      { rootMargin: "200px 0px 200px 0px" },
    );
    const seen = new WeakSet<Element>();
    const scan = () =>
      document.querySelectorAll(SELECTOR).forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        io.observe(el);
      });
    scan();
    let queued = false;
    const mo = new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        scan();
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      io.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
}
