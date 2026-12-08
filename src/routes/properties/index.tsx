import { createFileRoute, redirect } from "@tanstack/react-router";

import { PROPERTY_SLUGS } from "../../lib/constants";

export const Route = createFileRoute("/properties/")({
  beforeLoad: () => {
    throw redirect({
      to: "/properties/$propertyId",
      params: { propertyId: PROPERTY_SLUGS.THE_BLUE_OASIS },
      replace: true,
    });
  },
});
