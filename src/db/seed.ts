import { blueOasis } from "../lib/blue-oasis";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import * as schema from "./schema";

async function seed() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    console.error("DATABASE_URL is required");
    process.exit(1);
  }

  const client = postgres(connectionString);
  const db = drizzle(client, { schema });

  console.log("Seeding database...");

  // Create admin user
  const [adminUser] = await db
    .insert(schema.users)
    .values({
      email: "admin@jzvacationstays.com",
      name: "JZ Admin",
      role: "admin",
    })
    .returning();

  console.log("Created admin user:", adminUser.email);

  // Create the hosted property
  const [theBlueOasis] = await db
    .insert(schema.properties)
    .values({
      slug: "the-blue-oasis",
      name: "The Blue Oasis",
      tagline: blueOasis.tagline,
      description: blueOasis.description,
      maxGuests: blueOasis.maxGuests,
      bedrooms: blueOasis.bedrooms,
      bathrooms: blueOasis.bathrooms,
      cleaningFee: 25000, // $250.00
      amenities: blueOasis.amenities,
    })
    .returning();

  console.log("Created property:", theBlueOasis.name);

  // Create a sample turnover checklist
  const [turnoverChecklist] = await db
    .insert(schema.checklists)
    .values({
      propertyId: theBlueOasis.id,
      title: "Guest Turnover Checklist",
      type: "turnover",
      createdBy: adminUser.id,
    })
    .returning();

  await db.insert(schema.checklistItems).values([
    { checklistId: turnoverChecklist.id, title: "Strip all beds and start laundry", sortOrder: 0 },
    { checklistId: turnoverChecklist.id, title: "Clean all bathrooms", sortOrder: 1 },
    { checklistId: turnoverChecklist.id, title: "Vacuum and mop all floors", sortOrder: 2 },
    { checklistId: turnoverChecklist.id, title: "Wipe down kitchen surfaces and appliances", sortOrder: 3 },
    { checklistId: turnoverChecklist.id, title: "Restock toiletries and paper goods", sortOrder: 4 },
    { checklistId: turnoverChecklist.id, title: "Make all beds with fresh linens", sortOrder: 5 },
    { checklistId: turnoverChecklist.id, title: "Take out trash and recycling", sortOrder: 6 },
    { checklistId: turnoverChecklist.id, title: "Check A/C filter and thermostat", sortOrder: 7 },
    { checklistId: turnoverChecklist.id, title: "Set lockbox code for next guest", sortOrder: 8 },
  ]);

  console.log("Created turnover checklist with items");

  console.log("Seeding complete!");
  await client.end();
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
