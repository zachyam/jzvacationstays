import { blueOasis, listingMeta } from "../../lib/blue-oasis";
import { Icon } from "@iconify/react";
import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";

import { getPropertyBySlug } from "../../server/functions/properties";
import { getReviewsByProperty } from "../../server/functions/reviews";
import { getPropertyMedia, getRoomTypes } from "../../server/functions/property-media";
import { Header } from "../../components/layout/header";
import { PropertyAmenities } from "../../components/property/property-amenities";
import { PropertyDescription } from "../../components/property/property-description";
import { PropertyReviews } from "../../components/property/property-reviews";
import { HospitableWidget } from "../../components/booking/hospitable-widget";
import { InspectionImage } from "../../components/inspection-image";
import { cn } from "../../lib/utils";
import { PROPERTY_SLUGS } from "../../lib/constants";
import { sampleBlueOasisListing } from "../../lib/sample-property";

export const Route = createFileRoute("/properties/$propertyId")({
  loader: async ({ params }) => {
    let property;
    let photos;
    try {
      const result = await getPropertyBySlug({
        data: { slug: params.propertyId },
      });
      property = result.property;
      photos = result.photos;
    } catch {
      if (import.meta.env.DEV && params.propertyId === PROPERTY_SLUGS.THE_BLUE_OASIS) {
        return sampleBlueOasisListing;
      }
      return { property: null, photos: [], reviews: [], propertyMedia: [], roomTypes: [], loadError: true, isSample: false };
    }

    if (!property) {
      if (import.meta.env.DEV && params.propertyId === PROPERTY_SLUGS.THE_BLUE_OASIS) {
        return sampleBlueOasisListing;
      }
      return { property: null, photos: [], reviews: [], propertyMedia: [], roomTypes: [], loadError: false, isSample: false };
    }

    try {
      const [reviews, mediaData, roomData] = await Promise.all([
        getReviewsByProperty({ data: { propertyId: property.id } }),
        getPropertyMedia({ data: { propertyId: property.id } }),
        getRoomTypes({ data: { propertyId: property.id } }),
      ]);

      return {
        property,
        photos,
        reviews,
        propertyMedia: mediaData?.media || [],
        roomTypes: roomData?.rooms || [],
        loadError: false,
        isSample: false,
      };
    } catch (error) {
      console.error('Error loading property data:', error);
      return {
        property,
        photos,
        reviews: [],
        propertyMedia: [],
        roomTypes: [],
        loadError: false,
        isSample: false,
      };
    }
  },
  head: ({ loaderData }) => ({
    meta: loaderData?.property
      ? listingMeta(loaderData.isSample ? null : loaderData.property, loaderData.isSample ? null : loaderData.propertyMedia.find(m => m.category === "hero" && m.type === "image")?.url || loaderData.photos.find(p => p.isCover)?.url)
      : [{ name: "robots", content: "noindex" }],
  }),
  component: PropertyDetailPage,
});

function PropertyDetailPage() {
  const { property, photos, reviews, propertyMedia, roomTypes, loadError, isSample } = Route.useLoaderData();
  const { propertyId } = Route.useParams();
  const router = useRouter();
  const [photoIndex, setPhotoIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const allImages = Array.from(new Map([
    ...[...propertyMedia]
      .filter((media) => media.type === "image")
      .sort((a, b) => Number(b.category === "hero") - Number(a.category === "hero"))
      .map((media) => ({ url: media.url, caption: media.caption || property?.name || "The home" })),
    ...[...photos]
      .sort((a, b) => Number(b.isCover) - Number(a.isCover))
      .map((photo) => ({ url: photo.url, caption: photo.alt || property?.name || "The home" })),
    ...roomTypes.flatMap((room) => (room.media || [])
      .filter((media) => media.type === "image")
      .map((media) => ({ url: media.url, caption: media.caption || room.name }))),
  ].map((image) => [image.url, image])).values());

  const openPhoto = (url: string) => {
    const index = allImages.findIndex((image) => image.url === url);
    if (index >= 0) setPhotoIndex(index);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (photoIndex === null) {
      dialog.close();
      return;
    }
    if (!dialog.open) dialog.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [photoIndex]);

  if (!property && loadError && propertyId === PROPERTY_SLUGS.THE_BLUE_OASIS) {
    return (
      <main className="min-h-screen bg-stone-50">
        <div className="mx-auto max-w-screen-xl px-6 py-6 md:px-10 md:py-8"><Header /></div>
        <div className="mx-auto grid max-w-screen-xl gap-10 px-6 pb-16 pt-8 md:px-10 lg:grid-cols-12 lg:gap-12">
          <section className="lg:col-span-7">
            <h1 className="text-3xl font-medium tracking-tight text-stone-900 md:text-4xl">The Blue Oasis</h1>
            <div role="status" className="mt-8 rounded-2xl border border-stone-200 bg-white p-6">
              <h2 className="text-xl font-medium text-stone-900">Plan your stay</h2>
              <p className="mt-3 font-light leading-relaxed text-stone-600">
                The home’s photos and details are temporarily unavailable. You can still check live availability, see pricing, and book your stay.
              </p>
              <button type="button" onClick={() => router.invalidate()} className="mt-5 rounded-xl border border-stone-300 px-4 py-3 text-sm font-medium text-stone-800 transition-colors hover:bg-stone-50">
                Try loading details again
              </button>
            </div>
          </section>
          <aside id="book-your-stay" aria-labelledby="booking-heading" className="min-w-0 scroll-mt-8 lg:col-span-5">
            <div className="rounded-[2rem] border border-stone-200 bg-white p-4 shadow-xl shadow-stone-900/5 sm:p-6">
              <h2 id="booking-heading" className="mb-5 px-2 text-2xl font-medium tracking-tight text-stone-900">Book your stay</h2>
              <HospitableWidget />
            </div>
          </aside>
        </div>
      </main>
    );
  }

  if (!property) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-stone-50 px-6">
        <div className="max-w-md text-center">
          <h1 className="mb-4 text-3xl font-medium text-stone-900">Property not found</h1>
          <Link to="/" className="font-medium text-sky-600 hover:text-sky-700">Back to home</Link>
        </div>
      </main>
    );
  }

  // Keep edited listing copy, replacing only the old demo listing or missing fields.
  const demo = property.description?.startsWith("A stunning oceanfront villa perfect for family vacations.");
  const facts = demo ? blueOasis : property;
  const amenities = demo ? blueOasis.amenities : property.amenities || [];
  const previewImages = allImages.slice(0, 5);
  const additionalImages = previewImages.slice(1);
  const selectedImage = photoIndex === null ? null : allImages[photoIndex];
  const navigatePhoto = (direction: number) => {
    setPhotoIndex((index) => index === null ? null : (index + direction + allImages.length) % allImages.length);
  };

  return (
    <main className="min-h-screen bg-stone-50">
      <div className="mx-auto max-w-screen-xl px-6 py-6 md:px-10 md:py-8">
        <Header />
      </div>

      <section aria-label="Property overview" className="mx-auto max-w-screen-xl px-6 pt-6 md:px-10">
        {isSample && (
          <p className="mb-5 inline-flex rounded-full bg-sky-50 px-4 py-2 text-xs font-medium text-sky-700">
            Preview content · Sample details and stock photos
          </p>
        )}
        <h1 className="text-3xl font-medium tracking-tight text-stone-900 md:text-4xl">{property.name}</h1>
        <div className="mb-7 mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-light text-stone-600 md:text-base">
          <span className="flex items-center gap-2"><Icon icon="solar:map-point-linear" width={18} />Palm Harbor, Florida</span>
          <span>{facts.maxGuests} guests</span>
          <span>{facts.bedrooms} bedrooms</span>
          <span>{Number(facts.bathrooms)} baths</span>
        </div>

        <nav aria-label="Explore the home" className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-sky-900">
          <a className="rounded-full bg-sky-900 px-5 py-3 text-white hover:bg-sky-800" href="#book-your-stay">Check availability</a>
          <a className="py-3 hover:underline" href="#about">About</a>
          {amenities.length > 0 && <a className="py-3 hover:underline" href="#amenities">Amenities</a>}
          {roomTypes.length > 0 && <a className="py-3 hover:underline" href="#rooms-heading">Rooms</a>}
          {reviews.length > 0 && <a className="py-3 hover:underline" href="#reviews">Reviews</a>}
        </nav>
        {previewImages.length > 0 && (
          <div className="relative">
            <div className={cn(
              "grid h-[260px] gap-2 overflow-hidden rounded-3xl bg-stone-200 sm:h-[380px] lg:h-[440px]",
              additionalImages.length > 0 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1",
            )}>
              <button type="button" onClick={() => openPhoto(previewImages[0].url)} aria-label="View property photos" className="group relative min-h-0 overflow-hidden">
                <InspectionImage src={previewImages[0].url} alt={previewImages[0].caption} loading="eager" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
              </button>
              {additionalImages.length > 0 && (
                <div className={cn(
                  "hidden min-h-0 gap-2 sm:grid",
                  additionalImages.length === 1 && "grid-cols-1 grid-rows-1",
                  additionalImages.length === 2 && "grid-cols-1 grid-rows-2",
                  additionalImages.length > 2 && "grid-cols-2 grid-rows-2",
                )}>
                  {additionalImages.map((image, index) => (
                    <button key={image.url} type="button" onClick={() => openPhoto(image.url)} aria-label={`View photo ${index + 2}`} className={cn(
                      "group relative min-h-0 overflow-hidden",
                      additionalImages.length === 3 && index === 0 && "col-span-2",
                    )}>
                      <InspectionImage src={image.url} alt={image.caption} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button type="button" onClick={() => setPhotoIndex(0)} className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm font-medium text-stone-900 shadow-sm transition-colors hover:bg-stone-100">
              <Icon icon="solar:gallery-linear" width={18} />Show all photos
            </button>
          </div>
        )}
      </section>

      <section className="mx-auto grid w-full max-w-screen-xl grid-cols-1 gap-10 px-6 pb-24 pt-10 md:px-10 md:pt-12 lg:grid-cols-12 lg:gap-12">
        <div id="about" className="min-w-0 scroll-mt-6 lg:col-span-7">
          <p className="mb-6 text-xl font-medium text-stone-900">{facts.tagline === "Oceanfront" ? blueOasis.tagline : facts.tagline || blueOasis.tagline}</p>
          <PropertyDescription description={facts.description?.trim() || blueOasis.description} />
          {property.moreDetails && (
            <div className="mb-10 border-t border-stone-200 pt-10">
              <h2 className="mb-6 text-2xl font-medium tracking-tight text-stone-900 md:text-3xl">More about the home</h2>
              <div className="space-y-4 text-lg font-light leading-relaxed text-stone-700">
                {property.moreDetails.split(/\n\n+/).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
              </div>
            </div>
          )}
          <div id="amenities" className="border-t border-stone-200 pt-10">
            <PropertyAmenities amenities={amenities} />
          </div>

          {roomTypes.length > 0 && (
            <section className="mt-10 border-t border-stone-200 pt-10" aria-labelledby="rooms-heading">
              <h2 id="rooms-heading" className="mb-6 text-2xl font-medium tracking-tight text-stone-900 md:text-3xl">Rooms & sleeping arrangements</h2>
              <div className="grid gap-6 sm:grid-cols-2">
                {roomTypes.map((room) => (
                  <div key={room.id} className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
                    {(room.media || []).filter((media) => media.type === "image").slice(0, 1).map((media) => (
                      <button key={media.id} type="button" onClick={() => openPhoto(media.url)} aria-label={`View ${room.name}`} className="block aspect-[4/3] w-full overflow-hidden">
                        <InspectionImage src={media.url} alt={media.caption || room.name} className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]" />
                      </button>
                    ))}
                    <div className="p-5">
                      <h3 className="text-lg font-medium text-stone-900">{room.name}</h3>
                      {room.beds && <p className="mt-2 flex items-center gap-2 text-sm text-stone-600"><Icon icon="solar:bed-linear" width={18} />{room.beds}</p>}
                      {room.description && <p className="mt-3 font-light text-stone-600">{room.description}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {reviews.length > 0 && <div id="reviews" className="mt-10 border-t border-stone-200 pt-10"><PropertyReviews reviews={reviews} /></div>}
        </div>

        <aside id="book-your-stay" aria-labelledby="booking-heading" className="min-w-0 scroll-mt-8 lg:col-span-5">
          <div className="rounded-[2rem] border border-stone-200 bg-white p-4 shadow-[0_20px_40px_rgb(0,0,0,0.04)] sm:p-6 lg:sticky lg:top-8">
            <div className="mb-5 px-2">
              <h2 id="booking-heading" className="text-2xl font-medium tracking-tight text-stone-900">Book your stay</h2>
              <p className="mt-2 font-light leading-relaxed text-stone-600">Choose your dates for live availability and pricing at {property.name}.</p>
            </div>
            <HospitableWidget />
          </div>
        </aside>
      </section>

      <dialog ref={dialogRef} onClose={() => setPhotoIndex(null)} onCancel={() => setPhotoIndex(null)} onKeyDown={(event) => {
        if (event.key === "ArrowRight") { event.preventDefault(); navigatePhoto(1); }
        if (event.key === "ArrowLeft") { event.preventDefault(); navigatePhoto(-1); }
      }} aria-label="Property photos" className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none flex-col bg-stone-950 p-4 text-white backdrop:bg-black/80 open:flex md:p-6">
        <div className="mb-4 flex items-center justify-between gap-4">
          <p className="font-medium">{property.name}</p>
          <button type="button" onClick={() => setPhotoIndex(null)} aria-label="Close photos" className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"><Icon icon="solar:close-circle-linear" width={26} /></button>
        </div>
        {selectedImage && (
          <>
            <div className="flex min-h-0 flex-1 items-center justify-center">
              <InspectionImage key={selectedImage.url} src={selectedImage.url} alt={selectedImage.caption} loading="eager" className="h-full w-full object-contain" />
            </div>
            <div className="mt-4 flex items-center justify-between gap-4">
              <p className="text-sm text-white/80">{selectedImage.caption}<span className="ml-3 text-white/50">{(photoIndex ?? 0) + 1} / {allImages.length}</span></p>
              {allImages.length > 1 && (
                <div className="flex shrink-0 gap-2">
                  <button type="button" onClick={() => navigatePhoto(-1)} aria-label="Previous photo" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 hover:bg-white/10"><Icon icon="solar:alt-arrow-left-linear" width={24} /></button>
                  <button type="button" onClick={() => navigatePhoto(1)} aria-label="Next photo" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 hover:bg-white/10"><Icon icon="solar:alt-arrow-right-linear" width={24} /></button>
                </div>
              )}
            </div>
          </>
        )}
      </dialog>
    </main>
  );
}
