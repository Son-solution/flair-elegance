import Link from "next/link";
import type { ReactNode } from "react";
import { Magnetic } from "./Magnetic";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "ghost" | "circle";
  tone?: "light" | "dark";
  className?: string;
  external?: boolean;
  cursor?: string;
};

/**
 * Magnetic call-to-action. Text rolls vertically on hover, a silver
 * fill wipes in from below. Square corners, hairline borders.
 */
export function MagneticButton({
  href,
  children,
  variant = "ghost",
  tone = "light",
  className = "",
  external,
  cursor,
}: Props) {
  const base =
    "group relative inline-flex items-center justify-center overflow-hidden label transition-colors duration-500";
  const look =
    variant === "circle"
      ? `h-36 w-36 md:h-44 md:w-44 !rounded-full border ${tone === "light" ? "border-silver/50 text-white" : "border-black/40 text-black"}`
      : variant === "solid"
        ? `px-9 py-5 ${tone === "light" ? "bg-white text-black" : "bg-black text-white"}`
        : `px-9 py-5 border ${tone === "light" ? "border-silver/40 text-white" : "border-black/40 text-black"}`;
  const fill = tone === "light" ? (variant === "solid" ? "bg-silver" : "bg-white") : "bg-black";
  const hoverText = variant === "solid" ? "" : tone === "light" ? "group-hover:text-black" : "group-hover:text-white";

  const inner = (
    <>
      <span
        aria-hidden
        className={`absolute inset-0 translate-y-[101%] ${fill} transition-transform duration-700 ease-[var(--ease-silk)] group-hover:translate-y-0 ${variant === "circle" ? "!rounded-full" : ""}`}
      />
      <span className={`relative block overflow-hidden ${hoverText} transition-colors duration-500`}>
        <span className="block transition-transform duration-700 ease-[var(--ease-silk)] group-hover:-translate-y-full">
          {children}
        </span>
        <span aria-hidden className="absolute inset-0 block translate-y-full transition-transform duration-700 ease-[var(--ease-silk)] group-hover:translate-y-0">
          {children}
        </span>
      </span>
    </>
  );

  return (
    <Magnetic strength={variant === "circle" ? 0.45 : 0.25}>
      {external ? (
        <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined} className={`${base} ${look} ${className}`} data-cursor={cursor}>
          {inner}
        </a>
      ) : (
        <Link href={href} className={`${base} ${look} ${className}`} data-cursor={cursor}>
          {inner}
        </Link>
      )}
    </Magnetic>
  );
}
