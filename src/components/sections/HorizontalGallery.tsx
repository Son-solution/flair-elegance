"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { images, isClientImage, toneClass, type ImageKey, type ToneMode } from "@/lib/images";
import { PlaceholderTag } from "@/components/motion/MaskImage";

type Item = { key: ImageKey; caption?: string; tone?: ToneMode };

/**
 * Pinned horizontal film strip (GSAP). Scroll drives the strip sideways;
 * velocity skews the frames, each frame counter-parallaxes its image.
 * Falls back to a native horizontal scroller (snap) on reduced motion / small screens.
 */
export function HorizontalGallery({
  items,
  title,
  eyebrow,
  tone = "damen",
}: {
  items: Item[];
  title: React.ReactNode;
  eyebrow: string;
  tone?: "damen" | "herren" | "neutral";
}) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and (min-width: 900px)`, () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth;
        const skewTo = gsap.quickTo(".hg-frame", "skewX", { duration: 0.6, ease: "power3" });
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => skewTo(gsap.utils.clamp(-8, 8, self.getVelocity() / -400) * (tone === "herren" ? 0.3 : 1)),
          },
        });
        gsap.utils.toArray<HTMLElement>(".hg-img").forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -12 },
            {
              xPercent: 12,
              ease: "none",
              scrollTrigger: { trigger: img.parentElement, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
            },
          );
        });
        gsap.fromTo(".hg-progress", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${distance()}`, scrub: true } });
      });

      // Phones / tablets: native swipe strip, choreographed instead of pinned.
      mm.add(`${MOTION_OK} and (max-width: 899px)`, () => {
        const el = track.current!;
        const frames = gsap.utils.toArray<HTMLElement>(".hg-frame");
        // entrance when the strip scrolls into view
        gsap.from(frames.slice(0, 3), {
          clipPath: "inset(100% 0 0 0)",
          y: 40,
          duration: 1.4,
          ease: "expo.out",
          stagger: 0.12,
          scrollTrigger: { trigger: el, start: "top 80%", once: true },
        });
        // swipe: counter-parallax inside each frame + gentle focus on the centred frame
        const setters = frames.map((f) => ({
          img: gsap.quickSetter(f.querySelector(".hg-img"), "xPercent"),
          scale: gsap.quickTo(f, "scale", { duration: 0.6, ease: "power3" }),
        }));
        const progress = el.parentElement!.querySelector<HTMLElement>(".hg-progress");
        let raf = 0;
        const update = () => {
          raf = 0;
          const mid = window.innerWidth / 2;
          frames.forEach((f, i) => {
            const r = f.getBoundingClientRect();
            const off = gsap.utils.clamp(-1, 1, (r.left + r.width / 2 - mid) / window.innerWidth);
            setters[i].img(off * -9);
            setters[i].scale(1 - Math.abs(off) * 0.06);
          });
          const max = el.scrollWidth - el.clientWidth;
          if (progress) gsap.set(progress, { scaleX: max > 0 ? el.scrollLeft / max : 0 });
        };
        const onScroll = () => {
          if (!raf) raf = requestAnimationFrame(update);
        };
        update();
        el.addEventListener("scroll", onScroll, { passive: true });
        return () => {
          el.removeEventListener("scroll", onScroll);
          cancelAnimationFrame(raf);
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const heights = ["h-[62vh]", "h-[48vh]", "h-[70vh]", "h-[54vh]", "h-[66vh]", "h-[44vh]"];

  return (
    <section ref={root} className="relative overflow-hidden bg-black md:h-screen" aria-label={eyebrow}>
      <div
        ref={track}
        className="flex h-full snap-x snap-mandatory items-center gap-[4vw] overflow-x-auto px-[var(--gutter)] py-24 md:snap-none md:overflow-visible md:py-0 [scrollbar-width:none]"
        tabIndex={0}
        aria-label={`${eyebrow} – horizontal scrollen`}
      >
        <div className="flex w-[80vw] shrink-0 snap-start flex-col justify-center md:w-[36vw]">
          <p className="label mb-6 text-grey-300">{eyebrow}</p>
          <h2 className={tone === "herren" ? "voice-herren display-l text-white" : "font-display display-l text-white"}>{title}</h2>
          <p className="mt-8 max-w-sm text-sm leading-relaxed text-grey-300">
            {items.every((it) => isClientImage(images[it.key]))
              ? "Echte Arbeiten aus unserem Salon."
              : items.some((it) => isClientImage(images[it.key]))
                ? "Echte Arbeiten aus unserem Salon, ergänzt um lizenzierte Platzhalterbilder (gekennzeichnet)."
                : "Vorschau mit lizenzierten Platzhalterbildern – keine Arbeiten des Salons."}
          </p>
        </div>
        {items.map((it, i) => (
          <figure key={it.key} className={`hg-frame relative shrink-0 snap-center ${heights[i % heights.length]} ${i % 2 ? "self-end md:mb-[8vh]" : "self-start md:mt-[10vh]"}`}>
            <div className="relative h-full overflow-hidden" style={{ aspectRatio: `${images[it.key].width} / ${images[it.key].height}` }}>
              <div className="hg-img absolute inset-[-10%]">
                <Image src={images[it.key].src} alt={images[it.key].alt} fill sizes="(min-width: 900px) 40vw, 80vw" className={`object-cover ${toneClass(images[it.key], it.tone ?? "reveal")}`} />
              </div>
              {!isClientImage(images[it.key]) && <PlaceholderTag />}
            </div>
            <figcaption className="label mt-3 flex justify-between gap-6 text-[0.6rem] text-grey-300">
              <span className="tabular">{String(i + 1).padStart(2, "0")}</span>
              <span>{it.caption}</span>
            </figcaption>
          </figure>
        ))}
        <div className="w-[10vw] shrink-0" aria-hidden />
      </div>
      <div className="absolute inset-x-[var(--gutter)] bottom-8 h-px bg-white/15">
        <div className="hg-progress h-full origin-left bg-white" />
      </div>
    </section>
  );
}
