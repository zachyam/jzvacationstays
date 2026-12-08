import { PROPERTY_SLUGS } from "./constants";

// Development-only content for previewing the listing without a database.
const samplePhotos = [
  { id: "exterior", image: "photo-1499793983690-e29da59ef1c2", caption: "A sunny coastal escape" },
  { id: "living-room", image: "photo-1600210492486-724fe5c67fb0", caption: "An inviting space to unwind" },
  { id: "bedroom", image: "photo-1611892440504-42a792e24d32", caption: "A restful primary bedroom" },
  { id: "kitchen", image: "photo-1600566753086-00f18fb6b3ea", caption: "Room to cook and gather" },
  { id: "pool", image: "photo-1572331165267-854da2b10ccc", caption: "Slow afternoons by the pool" },
].map(({ id, image, caption }, index) => ({
  id,
  url: `https://images.unsplash.com/${image}?auto=format&fit=crop&w=1400&q=80`,
  alt: caption,
  isCover: index === 0,
}));

export const sampleBlueOasisListing = {
  property: {
    id: "sample-blue-oasis",
    slug: PROPERTY_SLUGS.THE_BLUE_OASIS,
    name: "The Blue Oasis",
    address: "Florida · Sample location",
    tagline: "Your own little corner of coastal calm",
    maxGuests: 8,
    bedrooms: 3,
    bathrooms: 2,
    description: "Trade your everyday routine for sun-filled mornings, relaxed afternoons, and a little more time together. The Blue Oasis is a bright, welcoming retreat designed for families and friends to settle in and feel at home.\n\nStart the day with coffee on the patio, spend the afternoon exploring the coast, and return for a home-cooked dinner around the table. Comfortable gathering spaces and thoughtful touches make it easy to enjoy the moments between your adventures.",
    moreDetails: "The space\nAn open living area brings everyone together, with cozy seating for movie nights and a dining table made for long breakfasts and board games. The kitchen has plenty of room to prepare your favorite meals.\n\nOutdoor living\nStep outside for a quiet morning, an afternoon by the pool, or a relaxed dinner in the fresh air. There’s space to stretch out, slow down, and enjoy the Florida sunshine.\n\nRest and recharge\nThree inviting bedrooms offer a comfortable place to unwind after a day out. Soft linens, simple coastal details, and room to unpack help make the stay feel easy from the moment you arrive.",
    amenities: ["WiFi", "Full kitchen", "Private pool", "Outdoor dining", "Washer/Dryer", "Free parking", "Air conditioning", "Board games", "Beach chairs", "Workspace"],
  },
  photos: samplePhotos,
  propertyMedia: [],
  roomTypes: [
    { id: "primary", name: "Primary bedroom", beds: "1 king bed", description: "A quiet retreat with soft linens and space to settle in.", photo: samplePhotos[2] },
    { id: "guest", name: "Guest bedroom", beds: "1 queen bed", description: "A cozy space for slow mornings and a good night’s sleep.", photo: samplePhotos[2] },
    { id: "family", name: "Family bedroom", beds: "2 twin beds", description: "A cheerful room for younger guests or friends traveling together.", photo: samplePhotos[1] },
  ].map(({ photo, ...room }) => ({
    ...room,
    media: [{ id: `${room.id}-photo`, url: photo.url, caption: photo.alt, type: "image" }],
  })),
  reviews: [],
  loadError: false,
  isSample: true,
};
