"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { openingHours, site } from "@/lib/site";
import type { Audience } from "@/lib/types";
import { bookingRequestSchema } from "@/lib/validation/booking";

export type BookingServiceView = { id: string; name: string; category: string; price: string; cents: number; audiences: Audience[] };

const steps = ["Bereich", "Leistungen", "Mitarbeiter", "Termin", "Kontakt"] as const;

function nextDays(n: number) {
  const out: Date[] = [];
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  for (let i = 0; i < n; i++) {
    out.push(new Date(d));
    d.setDate(d.getDate() + 1);
  }
  return out;
}
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

function exampleSlots(date: Date) {
  const h = openingHours.find((o) => o.day === date.getDay());
  if (!h?.open || !h.close) return [];
  const [oh, om] = h.open.split(":").map(Number);
  const [ch] = h.close.split(":").map(Number);
  const slots: string[] = [];
  for (let m = oh * 60 + om; m <= (ch - 1) * 60; m += 30) slots.push(`${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`);
  return slots;
}

/**
 * Online-Terminbuchung — PREVIEW ONLY.
 * Full step flow and validation with the real price data; it sends
 * nothing. Live availability, employees and confirmation e-mails arrive
 * in Phase 3 (Supabase + Resend).
 */
export function BookingPreview({ services, initialAudience }: { services: BookingServiceView[]; initialAudience?: Audience }) {
  const [step, setStep] = useState(initialAudience ? 1 : 0);
  const [audience, setAudience] = useState<Audience | null>(initialAudience ?? null);
  const [selected, setSelected] = useState<string[]>([]);
  const [date, setDate] = useState<string>("");
  const [time, setTime] = useState<string>("");
  const [form, setForm] = useState({ name: "", email: "", phone: "", note: "", privacyAccepted: false });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  // deep link from a service ("Termin anfragen"): ?leistung=<id> preselects it (preview only, nothing is sent)
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("leistung");
    const svc = id ? services.find((s) => s.id === id) : undefined;
    if (!svc) return;
    const aud = initialAudience ?? svc.audiences[0];
    if (!svc.audiences.includes(aud)) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time read of the URL on the client
    setAudience(aud);
    setSelected([svc.id]);
    setStep(1);
  }, [services, initialAudience]);

  const [days, setDays] = useState<Date[]>([]);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- dates depend on the visitor's "today"
  useEffect(() => setDays(nextDays(28)), []);
  const visible = services.filter((s) => audience && s.audiences.includes(audience));
  const grouped = visible.reduce<Record<string, BookingServiceView[]>>((acc, s) => ((acc[s.category] ??= []).push(s), acc), {});
  const picked = services.filter((s) => selected.includes(s.id));
  const total = picked.reduce((a, s) => a + s.cents, 0);
  const dateObj = days.find((d) => iso(d) === date);

  const canNext = [!!audience, selected.length > 0, true, !!date && !!time, true][step];

  const submit = () => {
    const parsed = bookingRequestSchema.safeParse({ audience, serviceIds: selected, employeeId: null, date, time, ...form, note: form.note || undefined });
    if (!parsed.success) {
      const e: Record<string, string> = {};
      parsed.error.issues.forEach((i) => (e[String(i.path[0])] ??= i.message));
      setErrors(e);
      return;
    }
    setErrors({});
    setDone(true);
  };

  const herren = audience === "herren";

  return (
    <div className="bg-black section-y" data-cursor-variant={audience ?? undefined}>
      <div className="container-x mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col gap-3 border border-white/25 bg-white/[0.03] p-5 md:flex-row md:items-center md:justify-between" role="note">
          <p className="label text-white">Vorschau · Online-Buchung noch nicht aktiv</p>
          <p className="text-sm text-grey-300">
            Es wird keine Anfrage gesendet. Termine bitte telefonisch: <a href={site.phone.href} className="text-white underline underline-offset-4">{site.phone.display}</a>
          </p>
        </div>

        {/* progress */}
        <ol className="mb-14 grid grid-cols-5 gap-2" aria-label="Buchungsschritte">
          {steps.map((s, i) => (
            <li key={s} aria-current={i === step ? "step" : undefined}>
              <button type="button" disabled={i > step || done} onClick={() => setStep(i)} className="w-full py-3 text-left disabled:cursor-default sm:py-0">
                <span className="relative mb-3 block h-px w-full bg-white/15">
                  <motion.span className="absolute inset-y-0 left-0 bg-white" initial={false} animate={{ width: i < step || done ? "100%" : i === step ? "50%" : "0%" }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} />
                </span>
                <span className={`label hidden text-[0.6rem] sm:block ${i <= step ? "text-white" : "text-grey-400"}`}>
                  {String(i + 1).padStart(2, "0")} {s}
                </span>
              </button>
            </li>
          ))}
        </ol>

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="min-h-[420px] lg:col-span-8">
            <AnimatePresence mode="wait">
              {done ? (
                <motion.div key="done" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
                  <p className="label mb-6 text-grey-300">Vorschau abgeschlossen</p>
                  <h2 className="font-display display-l italic text-white">Danke, {form.name.split(" ")[0]}.</h2>
                  <p className="lead mt-6 max-w-xl text-grey-300">
                    So wird die Buchung künftig aussehen. In dieser Vorschau wurde <strong className="font-medium text-white">keine Anfrage übermittelt</strong>. Bitte vereinbaren Sie Ihren Termin telefonisch unter {site.phone.display}.
                  </p>
                  <div className="mt-10 flex flex-wrap gap-4">
                    <a href={site.phone.href} className="label bg-white px-8 py-4 text-black">Jetzt anrufen</a>
                    <button type="button" className="label border border-white/30 px-8 py-4 text-white" onClick={() => { setDone(false); setStep(0); setSelected([]); setDate(""); setTime(""); }}>
                      Neu starten
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: herren ? 40 : 0, filter: herren ? "none" : "blur(8px)" }}
                  animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, x: herren ? -40 : 0, filter: herren ? "none" : "blur(8px)" }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  {step === 0 && (
                    <fieldset>
                      <legend className="font-display display-m mb-10 text-white">Für wen ist der Termin?</legend>
                      <div className="grid gap-4 sm:grid-cols-2">
                        {(["damen", "herren"] as const).map((a) => (
                          <button
                            key={a}
                            type="button"
                            onClick={() => { setAudience(a); setSelected([]); setStep(1); }}
                            aria-pressed={audience === a}
                            className={`group relative h-48 overflow-hidden border text-left transition-colors ${audience === a ? "border-white bg-white text-black" : "border-white/20 text-white hover:border-white/60"}`}
                          >
                            <span className={`absolute bottom-6 left-6 ${a === "damen" ? "font-display text-5xl italic" : "voice-herren text-5xl"}`}>{a === "damen" ? "Damen" : "Herren"}</span>
                          </button>
                        ))}
                      </div>
                    </fieldset>
                  )}

                  {step === 1 && (
                    <fieldset>
                      <legend className="font-display display-m mb-3 text-white">Welche Leistungen wünschen Sie?</legend>
                      <p className="mb-10 text-sm text-grey-300">Mehrfachauswahl möglich. Alle Preise sind Ab-Preise.</p>
                      {Object.entries(grouped).map(([cat, list]) => (
                        <div key={cat} className="mb-10">
                          <p className="label mb-4 text-grey-300">{cat}</p>
                          <ul className="grid gap-2 sm:grid-cols-2">
                            {list.map((s) => {
                              const on = selected.includes(s.id);
                              return (
                                <li key={s.id}>
                                  <label className={`flex cursor-pointer items-center justify-between gap-4 border px-5 py-4 transition-colors ${on ? "border-white bg-white/[0.06]" : "border-white/15 hover:border-white/40"}`}>
                                    <span className="flex items-center gap-4">
                                      <input
                                        type="checkbox"
                                        className="peer sr-only"
                                        checked={on}
                                        onChange={() => setSelected((x) => (on ? x.filter((i) => i !== s.id) : [...x, s.id]))}
                                      />
                                      <span aria-hidden className={`flex h-4 w-4 items-center justify-center border peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-silver ${on ? "border-white bg-white" : "border-white/40"}`}>
                                        {on && <span className="h-1.5 w-1.5 bg-black" />}
                                      </span>
                                      <span className="text-sm text-white">{s.name}</span>
                                    </span>
                                    <span className="tabular whitespace-nowrap text-sm text-grey-300">{s.price}</span>
                                  </label>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      ))}
                    </fieldset>
                  )}

                  {step === 2 && (
                    <fieldset>
                      <legend className="font-display display-m mb-10 text-white">Bei wem möchten Sie Ihren Termin?</legend>
                      <div className="border border-white bg-white/[0.06] px-6 py-6">
                        <p className="text-white">Nächste verfügbare Person</p>
                        <p className="mt-2 text-sm text-grey-300">Die Auswahl einzelner Mitarbeiterinnen und Mitarbeiter folgt mit der Freischaltung der Online-Terminbuchung.</p>
                      </div>
                    </fieldset>
                  )}

                  {step === 3 && (
                    <fieldset>
                      <legend className="font-display display-m mb-3 text-white">Wann passt es Ihnen?</legend>
                      <p className="mb-8 text-sm text-grey-300">Beispielzeiten innerhalb der Öffnungszeiten – keine Echtzeit-Verfügbarkeit in der Vorschau.</p>
                      <div className="-mx-1 mb-10 flex gap-2 overflow-x-auto px-1 pb-3 [scrollbar-width:thin]" data-lenis-prevent>
                        {days.map((d) => {
                          const closed = exampleSlots(d).length === 0;
                          const on = iso(d) === date;
                          return (
                            <button
                              key={iso(d)}
                              type="button"
                              disabled={closed}
                              onClick={() => { setDate(iso(d)); setTime(""); }}
                              aria-pressed={on}
                              aria-label={d.toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long" }) + (closed ? " – geschlossen" : "")}
                              className={`flex w-16 shrink-0 flex-col items-center border py-4 transition-colors ${on ? "border-white bg-white text-black" : closed ? "border-white/5 text-grey-400 line-through" : "border-white/15 text-white hover:border-white/50"}`}
                            >
                              <span className="label text-[0.55rem]">{d.toLocaleDateString("de-DE", { weekday: "short" })}</span>
                              <span className="font-display mt-1 text-2xl tabular">{d.getDate()}</span>
                              <span className="text-[0.6rem] opacity-70">{d.toLocaleDateString("de-DE", { month: "short" })}</span>
                            </button>
                          );
                        })}
                      </div>
                      {dateObj && (
                        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                          {exampleSlots(dateObj).map((t) => (
                            <button key={t} type="button" onClick={() => setTime(t)} aria-pressed={time === t} className={`border py-3 text-sm tabular transition-colors ${time === t ? "border-white bg-white text-black" : "border-white/15 text-white hover:border-white/50"}`}>
                              {t}
                            </button>
                          ))}
                        </div>
                      )}
                    </fieldset>
                  )}

                  {step === 4 && (
                    <fieldset className="grid gap-6">
                      <legend className="font-display display-m mb-6 text-white">Ihre Kontaktdaten</legend>
                      {(
                        [
                          ["name", "Name", "text", "name"],
                          ["email", "E-Mail", "email", "email"],
                          ["phone", "Telefon", "tel", "tel"],
                        ] as const
                      ).map(([k, label, type, ac]) => (
                        <div key={k}>
                          <label htmlFor={`bk-${k}`} className="label mb-2 block text-grey-300">{label}</label>
                          <input
                            id={`bk-${k}`}
                            type={type}
                            autoComplete={ac}
                            value={form[k]}
                            onChange={(e) => setForm({ ...form, [k]: e.target.value })}
                            aria-invalid={!!errors[k]}
                            aria-describedby={errors[k] ? `bk-${k}-err` : undefined}
                            className="w-full border-b border-white/25 bg-transparent py-3 text-base text-white outline-none transition-colors focus:border-white"
                          />
                          {errors[k] && <p id={`bk-${k}-err`} className="mt-2 text-sm text-silver-light">{errors[k]}</p>}
                        </div>
                      ))}
                      <div>
                        <label htmlFor="bk-note" className="label mb-2 block text-grey-300">Anmerkung (optional)</label>
                        <textarea id="bk-note" rows={3} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} className="w-full resize-none border-b border-white/25 bg-transparent py-3 text-base text-white outline-none focus:border-white" />
                      </div>
                      <label className="flex items-start gap-4 text-sm text-grey-300">
                        <input type="checkbox" checked={form.privacyAccepted} onChange={(e) => setForm({ ...form, privacyAccepted: e.target.checked })} className="mt-1 h-4 w-4 accent-white" />
                        <span>
                          Ich habe die <Link href="/datenschutz" className="text-white underline underline-offset-4">Datenschutzhinweise</Link> gelesen und bin mit der Verarbeitung meiner Angaben zur Terminvereinbarung einverstanden.
                        </span>
                      </label>
                      {errors.privacyAccepted && <p className="text-sm text-silver-light">{errors.privacyAccepted}</p>}
                    </fieldset>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {!done && (
              <div className="mt-12 flex items-center justify-between">
                <button type="button" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} className="label -my-3 py-3 pr-4 text-grey-300 transition-colors hover:text-white disabled:opacity-0">
                  ← Zurück
                </button>
                {step < 4 ? (
                  <button type="button" onClick={() => canNext && setStep((s) => s + 1)} disabled={!canNext} className="label bg-white px-8 py-4 text-black transition-opacity disabled:opacity-30">
                    Weiter
                  </button>
                ) : (
                  <button type="button" onClick={submit} className="label bg-white px-8 py-4 text-black">
                    Vorschau abschließen
                  </button>
                )}
              </div>
            )}
          </div>

          {/* summary */}
          <aside className="lg:col-span-4" aria-label="Zusammenfassung">
            <div className="sticky top-28 border border-white/15 p-6">
              <p className="label mb-6 text-grey-300">Ihre Auswahl</p>
              <dl className="space-y-4 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-grey-300">Bereich</dt>
                  <dd className="text-white">{audience ? (audience === "damen" ? "Damen" : "Herren") : "–"}</dd>
                </div>
                <div>
                  <dt className="mb-2 text-grey-300">Leistungen</dt>
                  <dd>
                    {picked.length ? (
                      <ul className="space-y-1.5">
                        {picked.map((p) => (
                          <li key={p.id} className="flex justify-between gap-3 text-white">
                            <span>{p.name}</span>
                            <span className="tabular whitespace-nowrap text-grey-300">{p.price}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <span className="text-white">–</span>
                    )}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-grey-300">Mitarbeiter</dt>
                  <dd className="text-white">Nächste verfügbare Person</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-grey-300">Termin</dt>
                  <dd className="text-white tabular">{dateObj ? `${dateObj.toLocaleDateString("de-DE", { weekday: "short", day: "2-digit", month: "2-digit" })}${time ? ` · ${time}` : ""}` : "–"}</dd>
                </div>
              </dl>
              <div className="mt-8 flex items-baseline justify-between border-t border-white/15 pt-6">
                <span className="label text-grey-300">Gesamt</span>
                <span className="font-display text-3xl text-white tabular">{total ? `ab ${total / 100} €` : "–"}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
