import { z } from "zod";

/**
 * Booking request schema — shared by the preview UI now and the
 * Server Action + Supabase RPC in Phase 3.
 */
export const bookingRequestSchema = z.object({
  audience: z.enum(["damen", "herren"]),
  serviceIds: z.array(z.string().min(1)).min(1, "Bitte wählen Sie mindestens eine Leistung."),
  employeeId: z.string().nullable(), // null = nächste verfügbare Person
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Bitte wählen Sie ein Datum."),
  time: z.string().regex(/^\d{2}:\d{2}$/, "Bitte wählen Sie eine Uhrzeit."),
  name: z.string().trim().min(2, "Bitte geben Sie Ihren Namen an.").max(120),
  email: z.email("Bitte geben Sie eine gültige E-Mail-Adresse an."),
  phone: z
    .string()
    .trim()
    .regex(/^[+0-9 ()/-]{6,24}$/, "Bitte geben Sie eine gültige Telefonnummer an."),
  note: z.string().trim().max(600).optional(),
  privacyAccepted: z.literal(true, { error: "Bitte bestätigen Sie die Datenschutzhinweise." }),
});

export type BookingRequest = z.infer<typeof bookingRequestSchema>;
