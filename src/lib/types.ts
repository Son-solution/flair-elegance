/**
 * Domain types, shaped to match the planned Supabase schema
 * (see docs/PROJECT_SPEC.md §7). Phase 2 reads them from local data;
 * Phase 3 swaps the repository implementation for Supabase.
 */

export type Audience = "damen" | "herren";

export interface ServiceCategory {
  id: string;
  slug: string;
  name: string;
  /** Which public areas show this category. Editable in the dashboard. */
  audiences: Audience[];
  sortOrder: number;
  active: boolean;
}

export interface Service {
  id: string;
  categoryId: string;
  name: string;
  description?: string;
  /** Price in cents; every current price is a "from" price. */
  priceFromCents: number;
  priceIsFrom: boolean;
  /** Unknown until provided by the salon. Never invent. */
  durationMinutes: number | null;
  bufferAfterMinutes: number | null;
  /** Optional per-service override of the category audiences. */
  audiences?: Audience[];
  sortOrder: number;
  active: boolean;
}

export interface Employee {
  id: string;
  displayName: string;
  role?: string;
  bio?: string;
  photoUrl?: string;
  serviceIds: string[];
  active: boolean;
}

export interface ServiceGroup {
  category: ServiceCategory;
  services: Service[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

/* ────────────────────────── Service media (dashboard-managed) ──────────────────────────
 * Only these records will be editable by the salon owners in the future dashboard:
 * photographs that belong to ONE individual service (its gallery + main photo) and
 * before/after pairs. Hero images, logo, brand/cinematic photographs, backgrounds and
 * every layout or animation setting stay protected design assets in src/lib/images.ts.
 * Shape mirrors the planned Supabase tables `service_media` and `before_after_pairs`.
 */

/** Where a photograph comes from. Stock photos are never presented as salon work. */
export type ImageSource = "client" | "stock";

export interface ServiceMedia {
  /** stable id (future primary key); also usable as an image key on the public site */
  id: string;
  /** owning service (Service.id). null = portfolio photo whose service is not yet confirmed */
  serviceId: string | null;
  src: string;
  width: number;
  height: number;
  alt: string;
  /** display order inside the service gallery (ascending) */
  sortOrder: number;
  /** the service's main photograph (at most one active per service) */
  isMain: boolean;
  active: boolean;
  source: ImageSource;
  /** true when the service assignment still needs the owners' confirmation */
  assignmentNeedsReview?: boolean;
  /** which public world shows the photo (a shared colour service can show different work for Damen and Herren) */
  audiences: Audience[];
}

/**
 * A genuine transformation of ONE customer. Only `verified` pairs are ever rendered
 * publicly; `pending` = visually matched, awaiting the owners' confirmation;
 * `candidate` = possible pair, not confirmed at all.
 */
export interface BeforeAfterPair {
  id: string;
  serviceId: string | null;
  before: { src: string; width: number; height: number; alt: string };
  after: { src: string; width: number; height: number; alt: string };
  status: "verified" | "pending" | "candidate";
  sortOrder: number;
  active: boolean;
  /** why the pair is (not yet) trusted — internal, never shown to visitors */
  note: string;
}
