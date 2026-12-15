import { createServerFn } from "@tanstack/react-start";
import { eq, and, desc } from "drizzle-orm";

import { db } from "../../db";
import { reviews } from "../../db/schema";

// Earlier database seeds inserted fictional reviews. Keep historical rows intact.
const sampleComments = new Set([
  "Absolutely magical! The kids loved waking up to the ocean every morning. We'll definitely be back.",
  "Perfect family getaway. The house had everything we needed and the beach was just steps away.",
  "Beautiful property with stunning views. Kitchen was well-stocked. Would have loved a few more beach towels.",
]);

export const getReviewsByProperty = createServerFn({ method: "GET" })
  .inputValidator((data: { propertyId: string }) => {
    if (!data.propertyId) throw new Error("Property ID is required");
    return data;
  })
  .handler(async ({ data }) => {
    const result = await db
      .select()
      .from(reviews)
      .where(
        and(
          eq(reviews.propertyId, data.propertyId),
          eq(reviews.isVisible, true),
        ),
      )
      .orderBy(desc(reviews.createdAt));

    return result.filter(review => !sampleComments.has(review.comment ?? ""));
  });
