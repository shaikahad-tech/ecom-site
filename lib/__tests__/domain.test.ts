import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  filterAndSortProducts,
  getAvailableColours,
  getAvailableSizes,
  getProductBySlug,
  getRelatedProducts,
  parseCatalogFilterFromParams,
} from "../catalog";
import {
  calculateCartSummary,
  generateOrderNumber,
  isValidLineItem,
  lineItemKey,
} from "../cart";
import {
  isValidPhone,
  validateCheckoutForm,
  validateContactForm,
} from "../validation";
import { formatINR } from "../format";
import { PRODUCTS } from "../../data/products";

describe("catalog integrity & domain module", () => {
  it("contains 16-24 unique products across 4 categories with valid local images", () => {
    assert.ok(PRODUCTS.length >= 16 && PRODUCTS.length <= 24);
    assert.equal(new Set(PRODUCTS.map((p) => p.category)).size, 4);
    assert.equal(new Set(PRODUCTS.map((p) => p.id)).size, PRODUCTS.length);
    assert.equal(new Set(PRODUCTS.map((p) => p.slug)).size, PRODUCTS.length);

    for (const product of PRODUCTS) {
      assert.ok(product.price > 0, `price must be > 0 for ${product.id}`);
      for (const img of product.images) {
        const diskPath = path.join(process.cwd(), "public", img.slice(1));
        assert.ok(fs.existsSync(diskPath), `missing image file: ${diskPath}`);
      }
    }
  });

  it("filters by category, size, colour (case-insensitive), maxPrice, and query", () => {
    const res = filterAndSortProducts({
      category: "Outerwear",
      size: "M",
      colour: "oxblood",
      maxPrice: 40000,
    });
    assert.ok(res.length >= 1);
    for (const p of res) {
      assert.equal(p.category, "Outerwear");
      assert.ok(p.sizes.includes("M"));
      assert.ok(p.colours.some((c) => c.name.toLowerCase() === "oxblood"));
      assert.ok(p.price <= 40000);
    }

    const search = filterAndSortProducts({ query: "cashmere" });
    assert.ok(search.length >= 2);
    const none = filterAndSortProducts({ query: "nonexistent-garment-xyz" });
    assert.equal(none.length, 0);
  });

  it("sorts by price-asc, price-desc, newest, and featured", () => {
    const asc = filterAndSortProducts({ sort: "price-asc" });
    const desc = filterAndSortProducts({ sort: "price-desc" });
    const newest = filterAndSortProducts({ sort: "newest" });
    assert.ok(asc[0].price <= asc[asc.length - 1].price);
    assert.ok(desc[0].price >= desc[desc.length - 1].price);
    assert.equal(newest[0].isNewArrival, true);
  });

  it("parses URLSearchParams case-insensitively and ignores invalid values", () => {
    const parsed = parseCatalogFilterFromParams(
      new URLSearchParams(
        "category=knitwear&size=s&colour=ivory&sort=price-asc&maxPrice=20000&q=wool",
      ),
    );
    assert.equal(parsed.category, "Knitwear");
    assert.equal(parsed.size, "S");
    assert.equal(parsed.colour, "ivory");
    assert.equal(parsed.sort, "price-asc");
    assert.equal(parsed.maxPrice, 20000);
    assert.equal(parsed.query, "wool");

    const invalid = parseCatalogFilterFromParams(
      new URLSearchParams("category=bogus&maxPrice=-100&sort=weird"),
    );
    assert.equal(invalid.category, undefined);
    assert.equal(invalid.maxPrice, undefined);
    assert.equal(invalid.sort, "featured");
  });

  it("exposes ordered sizes, deduplicated colours, missing slug lookup, and related backfill", () => {
    const sizes = getAvailableSizes();
    assert.deepEqual(sizes, ["XS", "S", "M", "L", "XL", "One Size"]);

    const colours = getAvailableColours();
    assert.equal(
      new Set(colours.map((c) => c.name)).size,
      colours.length,
    );

    assert.equal(getProductBySlug("missing-slug"), undefined);

    const product = getProductBySlug("alder-double-faced-overcoat");
    assert.ok(product);
    const related = getRelatedProducts(product, 6);
    assert.equal(related.length, 6);
    assert.ok(related.every((p) => p.id !== product.id));
  });
});

describe("cart domain module", () => {
  const sampleItem = {
    productId: "1",
    name: "Test",
    slug: "test",
    price: 10000,
    image: "/images/v2/lk-atelier-bench.jpg",
    size: "M",
    colour: "Obsidian",
    quantity: 1,
  };

  it("handles empty bag and exact shipping threshold boundary", () => {
    const empty = calculateCartSummary([]);
    assert.equal(empty.subtotal, 0);
    assert.equal(empty.shippingFee, 0);
    assert.equal(empty.freeShippingProgressPercent, 0);

    const below = calculateCartSummary([{ ...sampleItem, price: 14999 }]);
    assert.equal(below.qualifiesForFreeShipping, false);
    assert.equal(below.shippingFee, 450);
    assert.equal(below.amountRemainingForFreeShipping, 1);

    const exact = calculateCartSummary([{ ...sampleItem, price: 15000 }]);
    assert.equal(exact.qualifiesForFreeShipping, true);
    assert.equal(exact.shippingFee, 0);
    assert.equal(exact.amountRemainingForFreeShipping, 0);
  });

  it("clamps invalid numbers and validates persisted line items", () => {
    const summary = calculateCartSummary([
      { ...sampleItem, price: Number.NaN, quantity: 2 },
      { ...sampleItem, price: 5000, quantity: -3 },
    ]);
    assert.equal(summary.subtotal, 0);
    assert.equal(summary.shippingFee, 0);

    assert.equal(isValidLineItem(sampleItem), true);
    assert.equal(isValidLineItem(null), false);
    assert.equal(isValidLineItem({ ...sampleItem, quantity: 0 }), false);
    assert.equal(lineItemKey(sampleItem), "1::M::Obsidian");
  });

  it("generates formatted order numbers and Indian currency formatting", () => {
    assert.match(generateOrderNumber(42), /^LK-\d{4}-0042$/);
    assert.match(generateOrderNumber(-7), /^LK-\d{4}-0007$/);
    assert.equal(formatINR(38500), "₹38,500");
  });
});

describe("validation domain module", () => {
  it("validates checkout fields including punctuation-only phone and non-numeric postal code", () => {
    assert.equal(isValidPhone("-------"), false);
    assert.equal(isValidPhone("+91 98200 11223"), true);

    const errors = validateCheckoutForm({
      fullName: "A",
      email: "bad-email",
      phone: "-------",
      address: "123",
      city: " ",
      state: "",
      postalCode: "abcd",
    });
    assert.ok(errors.fullName);
    assert.ok(errors.email);
    assert.ok(errors.phone);
    assert.ok(errors.address);
    assert.ok(errors.city);
    assert.ok(errors.state);
    assert.ok(errors.postalCode);

    const valid = validateCheckoutForm({
      fullName: "Ananya Rao",
      email: "ananya@example.com",
      phone: "+91 98200 11223",
      address: "14 Arthur Bunder Road",
      city: "Mumbai",
      state: "Maharashtra",
      postalCode: "",
    });
    assert.deepEqual(valid, {});
  });

  it("validates contact form failure and happy paths", () => {
    const errors = validateContactForm({
      name: "",
      email: "invalid",
      subject: "Hi",
      message: "Short",
    });
    assert.ok(errors.name);
    assert.ok(errors.email);
    assert.ok(errors.subject);
    assert.ok(errors.message);

    assert.deepEqual(
      validateContactForm({
        name: "Ananya Rao",
        email: "ananya@example.com",
        subject: "Atelier appointment",
        message: "I would like to schedule a fitting in Mumbai.",
      }),
      {},
    );
  });
});
