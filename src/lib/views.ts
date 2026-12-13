import { categories, services } from "./data/services";
import { formatPrice, getServiceGroups } from "./repository";
import type { Audience } from "./types";
import type { PriceGroupView } from "@/components/sections/world/PriceLists";
import type { BookingServiceView } from "@/components/booking/BookingPreview";

export async function priceGroups(audience: Audience): Promise<PriceGroupView[]> {
  const groups = await getServiceGroups(audience);
  return groups.map((g) => ({
    slug: g.category.slug,
    name: g.category.name,
    items: g.services.map((s) => ({ id: s.id, name: s.name, price: formatPrice(s), cents: s.priceFromCents })),
  }));
}

export async function bookingServices(): Promise<BookingServiceView[]> {
  return services
    .filter((s) => s.active)
    .map((s) => {
      const c = categories.find((c) => c.id === s.categoryId)!;
      return {
        id: s.id,
        name: s.name,
        category: c.name,
        price: formatPrice(s),
        cents: s.priceFromCents,
        audiences: s.audiences ?? c.audiences,
      };
    });
}
