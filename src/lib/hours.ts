import { openingHours, type Weekday } from "./site";

const toMin = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

/** Current time parts in Europe/Berlin, independent of the visitor's zone. */
export function berlinNow(date = new Date()) {
  const parts = new Intl.DateTimeFormat("de-DE", {
    timeZone: "Europe/Berlin",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const map: Record<string, Weekday> = { So: 0, Mo: 1, Di: 2, Mi: 3, Do: 4, Fr: 5, Sa: 6 };
  const day = map[get("weekday").replace(".", "")] ?? 0;
  return { day, hour: Number(get("hour")), minute: Number(get("minute")), second: Number(get("second")) };
}

export type OpenState = { open: boolean; text: string };

export function openState(date = new Date()): OpenState {
  const now = berlinNow(date);
  const mins = now.hour * 60 + now.minute;
  const today = openingHours.find((h) => h.day === now.day);
  if (today?.open && today.close) {
    if (mins >= toMin(today.open) && mins < toMin(today.close)) {
      return { open: true, text: `Jetzt geöffnet · bis ${today.close} Uhr` };
    }
    if (mins < toMin(today.open)) return { open: false, text: `Heute ab ${today.open} Uhr geöffnet` };
  }
  for (let i = 1; i <= 7; i++) {
    const d = ((now.day + i) % 7) as Weekday;
    const next = openingHours.find((h) => h.day === d);
    if (next?.open) {
      return { open: false, text: `Geschlossen · ${i === 1 ? "morgen" : next.label} ab ${next.open} Uhr` };
    }
  }
  return { open: false, text: "Geschlossen" };
}
