"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { mainNav } from "@/lib/site";
import type { Audience } from "@/lib/types";

/** Sticky secondary navigation for the Damen / Herren worlds. */
export function SubNav({ audience }: { audience: Audience }) {
  const pathname = usePathname().replace(/\/$/, "") || "/";
  const root = mainNav.find((n) => n.href === `/${audience}`)!;
  const items = [{ href: root.href, label: "Übersicht" }, ...(root.children ?? [])];
  const herren = audience === "herren";

  return (
    <nav
      aria-label={`${root.label} – Bereiche`}
      className="sticky top-0 z-40 border-b border-white/10 bg-black/80 backdrop-blur-md"
    >
      <ul className="container-x flex gap-7 overflow-x-auto py-4 [scrollbar-width:none] md:justify-center md:gap-12">
        {items.map((item) => {
          const active = pathname === item.href;
          return (
            <li key={item.href} className="relative shrink-0">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`${herren ? "label" : "font-display text-lg italic"} hit block pb-1 transition-colors ${active ? "text-white" : "text-grey-300 hover:text-white"}`}
              >
                {item.label}
              </Link>
              {active && (
                <motion.span
                  layoutId={`subnav-${audience}`}
                  className={`absolute -bottom-[17px] left-0 h-px w-full ${herren ? "bg-white" : "bg-silver"}`}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
