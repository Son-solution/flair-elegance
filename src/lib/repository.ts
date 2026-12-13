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
