import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import pages from "../src/data/pages.js";
import clients from "../src/data/clients.js";
import services from "../src/data/services.js";
import portfolio from "../src/data/portfolio.js";
import testimonials from "../src/data/testimonials.js";
import forms from "../src/data/forms.js";
import { pageLinks, site } from "../src/data/site.js";

const root = path.resolve(import.meta.dirname, "..");
const localAsset = (image) => {
  if (image?.startsWith("/assets/"))
    assert(
      fs.existsSync(path.join(root, "public", image)),
      `Missing asset: ${image}`,
    );
};

assert.equal(pages.length, 9);
assert.equal(new Set(pages.map((page) => page.path)).size, pages.length);
assert.equal(
  new Set(services.map((service) => service.id)).size,
  services.length,
);
for (const page of pages) {
  assert(
    fs.existsSync(path.join(root, "src/app", page.path, "page.jsx")),
    `Missing route: ${page.path}`,
  );
  assert(page.title && page.description, `Missing metadata: ${page.path}`);
}
for (const link of pageLinks)
  assert(
    pages.some((page) => page.path === link.href),
    `Invalid navigation link: ${link.href}`,
  );
for (const item of [...pages, ...clients, ...services, ...portfolio])
  localAsset(item.image);
Object.values(site.logo).forEach(localAsset);
for (const schema of Object.values(forms)) {
  assert.equal(
    new Set(schema.fields.map((field) => field.name)).size,
    schema.fields.length,
  );
  assert.equal(new Set(schema.choices).size, schema.choices.length);
}
console.log(
  `Verified ${pages.length} routes, ${clients.length} clients, ${services.length} services, ${portfolio.length} portfolio entries, ${testimonials.length} testimonials, and form schemas.`,
);
