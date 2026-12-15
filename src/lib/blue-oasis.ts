// Crosswinds Full Home, checked against Hospitable Essentials on 2026-12-15.
export const blueOasis = {
  tagline: "A Palm Harbor home for beach days and poolside evenings",
  description: "Spend the morning on the Gulf Coast or play a round of golf nearby. Back at the house, fire up the grill on the patio, gather at the tiki bar or unwind in the heated pool and spa.\\n\\nInside, challenge someone to a game of pool or foosball. Five bedrooms and three bathrooms give groups of up to 10 space to spread out.",
  amenities: ["Heated pool", "Spa", "BBQ grill", "Tiki bar", "Pool table", "Foosball"],
  bedrooms: 5,
  bathrooms: 3,
  maxGuests: 10,
};

type Listing = { name: string; tagline?: string | null; description?: string | null };

export function listingCopy(property?: Listing | null) {
  const demo = property?.description?.startsWith("A stunning oceanfront villa perfect for family vacations.");
  const name = property?.name.trim() || "The Blue Oasis";
  const tagline = !demo && property?.tagline?.trim() && property.tagline.trim() !== "Oceanfront"
    ? property.tagline.trim() : blueOasis.tagline;
  const summary = (!demo && property?.description?.trim() || tagline).replace(/\s+/g, " ");
  return { name, tagline, summary: summary.length > 160 ? summary.slice(0, 157).replace(/\s+\S*$/, "") + "…" : summary };
}

export function listingMeta(property?: Listing | null, image?: string | null) {
  const { name, summary } = listingCopy(property);
  const title = name + " | Palm Harbor, FL Vacation Rental";
  return [
    { title: title },
    { name: "description", content: summary },
    { property: "og:type", content: "website" },
    { property: "og:title", content: title },
    { property: "og:description", content: summary },
    ...(image?.startsWith("https://") ? [{ property: "og:image", content: image }] : []),
  ];
}
