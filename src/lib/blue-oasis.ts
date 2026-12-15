// Crosswinds Full Home, checked against Hospitable Essentials on 2026-12-15.
export const blueOasis = {
  title: "The Blue Oasis | Palm Harbor, FL Vacation Rental",
  summary: "Stay in Palm Harbor, Florida, with room for 10. Enjoy a heated pool and spa, a patio with a tiki bar, and a game room with pool and foosball.",
  tagline: "A Palm Harbor home for beach days and poolside evenings",
  description: "Spend the morning on the Gulf Coast or play a round of golf nearby. Back at the house, fire up the grill on the patio, gather at the tiki bar or unwind in the heated pool and spa.\\n\\nInside, challenge someone to a game of pool or foosball. Five bedrooms and three bathrooms give groups of up to 10 space to spread out.",
  amenities: ["Heated pool", "Spa", "BBQ grill", "Tiki bar", "Pool table", "Foosball"],
  bedrooms: 5,
  bathrooms: 3,
  maxGuests: 10,
};

export function listingMeta(image?: string | null) {
  return [
    { title: blueOasis.title },
    { name: "description", content: blueOasis.summary },
    { property: "og:type", content: "website" },
    { property: "og:title", content: blueOasis.title },
    { property: "og:description", content: blueOasis.summary },
    ...(image?.startsWith("https://") ? [{ property: "og:image", content: image }] : []),
  ];
}
