-- Retire the listing without deleting bookings, reviews, or operational history.
UPDATE "properties"
SET "is_active" = false, "updated_at" = now()
WHERE "slug" = 'surfers-serenity';
