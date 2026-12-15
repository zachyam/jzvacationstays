type Listing = { name: string; tagline?: string | null; description?: string | null };

export function listingCopy(property?: Listing | null) {
  const name = property?.name.trim() || "JZ Vacation Stays";
  const tagline = property?.tagline?.trim() || "";
  const summary = (property?.description?.trim() || tagline || name).replace(/\s+/g, " ");
  return { name, tagline, summary: summary.length > 160 ? summary.slice(0, 157).replace(/\s+\S*$/, "") + "…" : summary };
}

export function listingMeta(property?: Listing | null, image?: string | null) {
  const { name, summary } = listingCopy(property);
  const title = property?.name.trim() ? name + " | JZ Vacation Stays" : name;
  return [
    { title: title },
    { name: "description", content: summary },
    { property: "og:type", content: "website" },
    { property: "og:title", content: title },
    { property: "og:description", content: summary },
    ...(image?.startsWith("https://") ? [{ property: "og:image", content: image }] : []),
  ];
}
