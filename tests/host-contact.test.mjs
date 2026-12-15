import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { HostContact } from "../src/components/layout/host-contact.tsx";

test("homepage keeps the photo and one property link without contact details", () => {
  const home = readFileSync(new URL("../src/routes/index.tsx", import.meta.url), "utf8");
  assert.match(home, /<img\s+src=\{imageUrl\}/);
  assert.equal(home.match(/<Link\s/g)?.length, 1);
  assert.doesNotMatch(home, /HostContact|mailto:|tel:/);
});

test("host contact follows the description and precedes amenities", () => {
  const listing = readFileSync(new URL("../src/routes/properties/$propertyId.tsx", import.meta.url), "utf8");
  const about = listing.slice(listing.indexOf('id="about"'), listing.indexOf('id="amenities"'));
  assert.match(about, /<PropertyDescription[\s\S]*<HostContact/);
  const html = renderToStaticMarkup(createElement(HostContact));
  assert.match(html, /Contact the host/);
  assert.match(html, /href="tel:\+18503592559"/);
  assert.match(html, /href="mailto:thejzrealestate@gmail.com"/);
});
