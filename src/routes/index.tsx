import { listingMeta } from "../lib/blue-oasis";
import { Icon } from "@iconify/react";
import { createFileRoute, Link, redirect } from "@tanstack/react-router";

import { Header } from "../components/layout/header";
import { PROPERTY_SLUGS } from "../lib/constants";
import { getProperties } from "../server/functions/properties";

export const Route = createFileRoute("/")({
  beforeLoad: () => {
    if (typeof window !== "undefined" && window.location.hostname.startsWith("admin.")) {
      throw redirect({ to: "/admin/dashboard" });
    }
  },
  loader: async () => {
    try {
      const properties = await getProperties();
      return { property: properties.find((property) => property.slug === PROPERTY_SLUGS.THE_BLUE_OASIS) ?? null };
    } catch {
      return { property: null };
    }
  },
  head: ({ loaderData }) => ({ meta: listingMeta(loaderData?.property?.thumbnailUrl) }),
  component: HomePage,
});

function HomePage() {
  const { property } = Route.useLoaderData();
  const imageUrl = property?.thumbnailUrl;

  return (
    <main className="relative isolate min-h-dvh w-full bg-gradient-to-br from-sky-950 to-teal-700 text-white">
      {imageUrl && <img
        src={imageUrl}
        alt=""
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-stone-950/80 via-stone-950/45 to-stone-950/10" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-stone-950/35 via-transparent to-stone-950/25" />

      <Header variant="transparent" />

      <section className="mx-auto flex min-h-dvh w-full max-w-screen-2xl flex-col justify-center px-6 pb-8 pt-32 md:px-10 lg:px-12">
        <p className="mb-5 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.24em] text-white/80 [@media(max-height:540px)]:hidden">
          <span className="h-1.5 w-1.5 rounded-full bg-sky-300" />
          Palm Harbor, Florida
        </p>
        <h1 className="text-[clamp(3.5rem,12vmin,8rem)] font-medium leading-[0.95] tracking-tight [@media(max-height:540px)]:text-5xl">
          The Blue <br className="[@media(max-height:540px)]:hidden" />
          <span className="font-light italic text-sky-200">Oasis.</span>
        </h1>
        <p className="mt-6 max-w-sm text-lg font-light leading-relaxed text-white/90 sm:text-xl [@media(max-height:540px)]:mt-4 [@media(max-height:540px)]:text-base">
          Five bedrooms for up to 10 guests. Swim in the heated pool, relax in the spa or meet up for foosball in the game room.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3 [@media(max-height:540px)]:mt-5">
          <Link
            to="/properties/$propertyId"
            params={{ propertyId: PROPERTY_SLUGS.THE_BLUE_OASIS }}
            hash="book-your-stay"
            className="inline-flex rounded-full bg-sky-200 px-6 py-4 font-medium text-sky-950 hover:bg-sky-100"
          >
            Check availability
          </Link>
          <Link
            to="/properties/$propertyId"
            params={{ propertyId: PROPERTY_SLUGS.THE_BLUE_OASIS }}
            className="inline-flex items-center gap-3 rounded-full bg-white px-5 py-3.5 text-sm font-medium text-stone-900 shadow-lg transition-colors hover:bg-sky-50 sm:px-7 sm:py-4 sm:text-base"
          >
            Explore the home
            <Icon icon="solar:arrow-right-up-linear" width={20} />
          </Link>
        </div>
      </section>
    </main>
  );
}
