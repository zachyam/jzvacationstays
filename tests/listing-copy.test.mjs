import test from "node:test";
import assert from "node:assert/strict";
import { listingCopy, listingMeta } from "../src/lib/listing-meta.ts";

test("admin edits supply the homepage and sharing preview", () => {
  const listing = { name: "Bay House", tagline: "Poolside evenings", description: "A quiet\n retreat" };
  assert.equal(listingCopy(listing).tagline, listing.tagline);
  const meta = listingMeta(listing);
  assert.match(meta[0].title, /^Bay House/);
  assert.equal(meta[1].content, "A quiet retreat");
  assert.equal(meta[4].content, meta[1].content);
});
test("missing fields never supply another listing's details", () => {
  assert.equal(listingCopy(null).summary, "JZ Vacation Stays");
  assert.deepEqual(listingCopy({ name: "Cabin", tagline: " " }), { name: "Cabin", tagline: "", summary: "Cabin" });
  assert.equal(listingCopy({ name: "Cabin", tagline: "Oceanfront" }).summary, "Oceanfront");
});
