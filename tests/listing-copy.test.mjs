import test from "node:test";
import assert from "node:assert/strict";
import { listingCopy, listingMeta } from "../src/lib/blue-oasis.ts";

test("admin edits supply the homepage and sharing preview", () => {
  const listing = { name: "Bay House", tagline: "Poolside evenings", description: "A quiet\n retreat" };
  assert.equal(listingCopy(listing).tagline, listing.tagline);
  const meta = listingMeta(listing);
  assert.match(meta[0].title, /^Bay House/);
  assert.equal(meta[1].content, "A quiet retreat");
  assert.equal(meta[4].content, meta[1].content);
});
test("demo copy and empty fields use a fallback", () => {
  assert.ok(listingCopy(null).summary);
  assert.doesNotMatch(listingCopy({name:"Home", tagline:"Oceanfront", description:"A stunning oceanfront villa perfect for family vacations."}).summary, /oceanfront/i);
});
