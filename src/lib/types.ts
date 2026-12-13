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
