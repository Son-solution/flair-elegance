"use client";

import { useEffect } from "react";

/**
 * Site-wide observer for `.tone-reveal` photographs: they start monochrome and
 * fade into their natural colour once they are well inside the viewport — on
 * touch devices exactly as on desktop (no hover needed). One IntersectionObserver
 * for the whole site; new images (route changes) are picked up via a
 * MutationObserver. Each image turns only once and is then released.
 */
export function ToneReveal() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll<HTMLElement>(".tone-reveal").forEach((el) => el.setAttribute("data-tone-in", ""));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target;
          el.setAttribute("data-tone-in", "");
          // GPU layer only for the duration of the fade, then released
          el.addEventListener("transitionend", () => el.setAttribute("data-tone-done", ""), { once: true });
          window.setTimeout(() => el.setAttribute("data-tone-done", ""), 3000);
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -16% 0px", threshold: 0.2 },
    );
    const scan = () => document.querySelectorAll<HTMLElement>(".tone-reveal:not([data-tone-in])").forEach((el) => io.observe(el));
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
      io.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
}
