import { categories, services } from "./data/services";
import type { Audience, Employee, Service, ServiceGroup } from "./types";

/**
 * Data access layer. Every page reads through these async functions so the
 * Phase 3 switch to Supabase only replaces this file (plus cache tags for
 * on-demand revalidation when owners edit prices in the dashboard).
 */

function visibleFor(service: Service, audience: Audience, categoryAudiences: Audience[]) {
  return (service.audiences ?? categoryAudiences).includes(audience);
}

export async function getServiceGroups(audience?: Audience): Promise<ServiceGroup[]> {
  return categories
    .filter((c) => c.active && (!audience || c.audiences.includes(audience)))
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((category) => ({
      category,
      services: services
        .filter(
          (s) =>
            s.active &&
            s.categoryId === category.id &&
            (!audience || visibleFor(s, audience, category.audiences)),
        )
        .sort((a, b) => a.sortOrder - b.sortOrder),
    }))
    .filter((g) => g.services.length > 0);
}

export async function getAllServices(): Promise<Service[]> {
  return services.filter((s) => s.active);
}

/** No employee data has been provided yet. */
export async function getEmployees(): Promise<Employee[]> {
  return [];
}

export function formatPrice(service: Pick<Service, "priceFromCents" | "priceIsFrom">) {
  const euros = new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(service.priceFromCents / 100);
  return service.priceIsFrom ? `ab ${euros}` : euros;
}

/* ───────────── Service media (dashboard-managed in Phase 3) ─────────────
 * The public site reads service photographs and before/after pairs ONLY through
 * these functions. Phase 3 swaps the bodies for Supabase queries; callers stay. */
import { beforeAfterPairs, serviceMedia } from "./data/service-media";
import type { BeforeAfterPair, ServiceMedia } from "./types";

const byOrder = <T extends { sortOrder: number }>(a: T, b: T) => a.sortOrder - b.sortOrder;

/** Active gallery of one individual service, main photograph first. */
export async function getServiceGallery(serviceId: string, audience?: Audience): Promise<ServiceMedia[]> {
  return (serviceMedia as readonly ServiceMedia[])
    .filter((m) => m.active && m.serviceId === serviceId && (!audience || m.audiences.includes(audience)))
    .sort((a, b) => Number(b.isMain) - Number(a.isMain) || byOrder(a, b));
}

/** Main photograph of a service, if one is set. */
export async function getServiceMainImage(serviceId: string, audience?: Audience): Promise<ServiceMedia | null> {
  return (await getServiceGallery(serviceId, audience)).find((m) => m.isMain) ?? null;
}

/** All active real-work photographs (for portfolio pages). */
export async function getPortfolioMedia(): Promise<ServiceMedia[]> {
  return (serviceMedia as readonly ServiceMedia[]).filter((m) => m.active && m.source === "client");
}

/**
 * Before/after pairs. Public pages call this without options and only ever receive
 * verified pairs. `includeUnconfirmed` exists for the local review preview only.
 */
export async function getBeforeAfterPairs(opts: { serviceId?: string; includeUnconfirmed?: boolean } = {}): Promise<BeforeAfterPair[]> {
  return beforeAfterPairs
    .filter((p) => p.active && (opts.includeUnconfirmed || p.status === "verified"))
    .filter((p) => opts.serviceId === undefined || p.serviceId === opts.serviceId)
    .sort(byOrder);
}
