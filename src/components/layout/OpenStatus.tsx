"use client";

import { useEffect, useState } from "react";
import { berlinNow, openState, type OpenState } from "@/lib/hours";

/** Live open/closed indicator (Europe/Berlin), refreshed every 30 s. */
export function OpenStatus({ className = "" }: { className?: string }) {
  const [state, setState] = useState<OpenState | null>(null);
  useEffect(() => {
    const update = () => setState(openState());
    update();
    const id = setInterval(update, 30_000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className={`inline-flex items-center gap-3 ${className}`} aria-live="polite">
      <span
        aria-hidden
        className={`block h-1.5 w-1.5 !rounded-full ${state?.open ? "bg-white" : "bg-grey-500"}`}
        style={state?.open ? { animation: "pulse-dot 2.4s ease-in-out infinite" } : undefined}
      />
      <span>{state?.text ?? "Öffnungszeiten"}</span>
    </span>
  );
}

/** Live Wiesbaden clock with ticking seconds. */
export function LiveClock({ className = "" }: { className?: string }) {
  const [t, setT] = useState<string>("--:--:--");
  useEffect(() => {
    const update = () => {
      const n = berlinNow();
      setT([n.hour, n.minute, n.second].map((v) => String(v).padStart(2, "0")).join(":"));
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className={`tabular ${className}`} aria-label="Aktuelle Uhrzeit in Wiesbaden">
      {t}
    </span>
  );
}
