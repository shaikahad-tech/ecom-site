import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_TAILORING_CONFIG,
  calculateTailoringDelta,
  getTailoringGuardrails,
  recommendBeltSize,
  sanitizeMonogramInitials,
  summarizeTailoringConfig,
} from "../customize";
import { lineItemKey } from "../cart";

describe("tailoring customization module", () => {
  it("computes accurate INR delta for bespoke blazer, trouser, and shirt options", () => {
    const baseBlazer = DEFAULT_TAILORING_CONFIG("blazer");
    assert.equal(calculateTailoringDelta(baseBlazer), 0);

    const bespokeBlazer = {
      ...baseBlazer,
      lapel: "peak" as const,
      canvas: "full" as const,
      buttons: "brass" as const,
    };
    assert.equal(calculateTailoringDelta(bespokeBlazer), 1500 + 4500 + 1800);

    const bespokeTrouser = {
      ...DEFAULT_TAILORING_CONFIG("trouser"),
      waist: "side-adjusters" as const,
      turnUpCuff: true,
    };
    assert.equal(calculateTailoringDelta(bespokeTrouser), 1400);

    const bespokeShirt = {
      ...DEFAULT_TAILORING_CONFIG("shirt"),
      cuff: "french" as const,
    };
    assert.equal(calculateTailoringDelta(bespokeShirt), 900);
  });

  it("flags tailoring guardrails cleanly", () => {
    const badBlazer = {
      ...DEFAULT_TAILORING_CONFIG("blazer"),
      canvas: "full" as const,
      lining: "unlined" as const,
    };
    assert.ok(getTailoringGuardrails(badBlazer).length > 0);

    const badTrouser = {
      ...DEFAULT_TAILORING_CONFIG("trouser"),
      fit: "slim" as const,
      trouserBreak: "full" as const,
    };
    assert.ok(getTailoringGuardrails(badTrouser).length > 0);
  });

  it("sanitizes monogram initials and summarizes configs", () => {
    assert.equal(sanitizeMonogramInitials("a.k!9z"), "A.K");
    const summary = summarizeTailoringConfig({
      ...DEFAULT_TAILORING_CONFIG("blazer"),
      lapel: "peak",
      monogramInitials: "a.r",
    });
    assert.ok(summary.includes("Peak Lapel"));
    assert.ok(summary.includes("Monogram: A.R"));
  });

  it("separates customized line items from stock items via lineItemKey", () => {
    const base = {
      productId: "lk-acc-05",
      size: "One Size",
      colour: "Obsidian",
    };
    const keyPlain = lineItemKey(base);
    const keyStamped = lineItemKey({
      ...base,
      monogram: {
        initials: "AK",
        finish: "gold",
        font: "serif",
        placement: "Interior Fold",
      },
    });
    assert.notEqual(keyPlain, keyStamped);
  });
});

describe("belt sizing helper", () => {
  it("recommends S, M, L accurately for cm and waist inches", () => {
    assert.equal(recommendBeltSize({ mode: "belt-cm", value: 80 }).size, "S");
    assert.equal(recommendBeltSize({ mode: "belt-cm", value: 90 }).size, "M");
    assert.equal(recommendBeltSize({ mode: "belt-cm", value: 102 }).size, "L");
    assert.equal(recommendBeltSize({ mode: "waist-in", value: 30 }).size, "S");
    assert.equal(recommendBeltSize({ mode: "waist-in", value: 34 }).size, "M");
    assert.equal(recommendBeltSize({ mode: "waist-in", value: 38 }).size, "L");
  });
});
