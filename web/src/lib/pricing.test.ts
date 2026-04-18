import { describe, test, expect } from "bun:test";
import {
  calculateMonthlyEarnings,
  weightedFill,
  CAPACITY_TIERS,
  KP_MARGIN,
  PARTNER_SHARE,
} from "./pricing";

describe("weightedFill — progressive tier accumulation", () => {
  test("fill=0 returns 0", () => {
    expect(weightedFill(0)).toBe(0);
  });

  test("fill below first bracket scales at 1.0×", () => {
    expect(weightedFill(25)).toBe(25);
    expect(weightedFill(49)).toBe(49);
  });

  test("fill exactly at 50 stays in tier 1 (boundary belongs below)", () => {
    expect(weightedFill(50)).toBe(50);
  });

  test("fill=51 picks up 1% at the 1.05× rate", () => {
    // 50×1.00 + 1×1.05 = 51.05
    expect(weightedFill(51)).toBeCloseTo(51.05, 5);
  });

  test("fill=60 closes tier 2 exactly", () => {
    // 50×1.00 + 10×1.05 = 60.5
    expect(weightedFill(60)).toBeCloseTo(60.5, 5);
  });

  test("fill=70 closes tier 3 exactly", () => {
    // 50 + 10.5 + 11.25 = 71.75
    expect(weightedFill(70)).toBeCloseTo(71.75, 5);
  });

  test("fill=75 splits tier 4", () => {
    // 50 + 10.5 + 11.25 + 5×1.175 = 77.625
    expect(weightedFill(75)).toBeCloseTo(77.625, 5);
  });

  test("fill=80 closes tier 4 exactly", () => {
    // 50 + 10.5 + 11.25 + 11.75 = 83.5
    expect(weightedFill(80)).toBeCloseTo(83.5, 5);
  });

  test("fill=90 closes tier 5 exactly", () => {
    // 50 + 10.5 + 11.25 + 11.75 + 12.5 = 96.0
    expect(weightedFill(90)).toBeCloseTo(96.0, 5);
  });

  test("fill=100 closes all tiers (max weighted capacity)", () => {
    // 50 + 10.5 + 11.25 + 11.75 + 12.5 + 13.5 = 109.5
    expect(weightedFill(100)).toBeCloseTo(109.5, 5);
  });

  test("is monotonic across its domain", () => {
    let prev = -1;
    for (let fill = 0; fill <= 100; fill += 1) {
      const w = weightedFill(fill);
      expect(w).toBeGreaterThanOrEqual(prev);
      prev = w;
    }
  });

  test("clamps out-of-range inputs", () => {
    expect(weightedFill(-10)).toBe(0);
    expect(weightedFill(150)).toBeCloseTo(109.5, 5);
  });

  test("has no cliffs at any tier boundary (delta stays < 1.4 per +1%)", () => {
    for (let fill = 1; fill <= 100; fill += 1) {
      const delta = weightedFill(fill) - weightedFill(fill - 1);
      // At any +1% increment, the weighted gain is at most the top tier's
      // rate (1.35). The previous flat-rate model had +5.25 jumps at tier
      // boundaries — this test would have caught that regression.
      expect(delta).toBeLessThanOrEqual(1.4);
    }
  });
});

describe("calculateMonthlyEarnings — worked examples", () => {
  test("base case: 1 session × 1 slot × RM60 × 49% fill matches spreadsheet H4 (RM 30.60)", () => {
    // At <50% fill the multiplier is 1.00× so per-slot payout should be
    // exactly list × (1-KP_MARGIN) × PARTNER_SHARE = 60 × 0.85 × 0.60 = RM 30.60.
    // Reverse from the calculator's monthly result:
    const monthly = calculateMonthlyEarnings({
      classesPerWeek: 1,
      spotsPerClass: 1,
      pricePerSpot: 60,
      fillRate: 49,
    });
    // 1 × 1 × 0.49 × 60 × 0.85 × 0.60 × 4.33 = 64.90 → rounded 65
    expect(monthly).toBe(65);
    // Per-slot per-week payout unrounded: 60 × 0.85 × 0.60 × 1.00 = 30.60
    const perSlotUnrounded = 60 * (1 - KP_MARGIN) * PARTNER_SHARE;
    expect(perSlotUnrounded).toBeCloseTo(30.6, 5);
  });

  test("defaults (10 × 8 × RM30 × 70% fill) matches hand-computed RM 3,803", () => {
    expect(
      calculateMonthlyEarnings({
        classesPerWeek: 10,
        spotsPerClass: 8,
        pricePerSpot: 30,
        fillRate: 70,
      })
    ).toBe(3803);
  });

  test("sanity sweep — monthly is monotonic in fill rate", () => {
    let prev = -1;
    for (let fill = 0; fill <= 100; fill += 5) {
      const monthly = calculateMonthlyEarnings({
        classesPerWeek: 10,
        spotsPerClass: 8,
        pricePerSpot: 30,
        fillRate: fill,
      });
      expect(monthly).toBeGreaterThanOrEqual(prev);
      prev = monthly;
    }
  });

  test("zero inputs return zero", () => {
    expect(
      calculateMonthlyEarnings({
        classesPerWeek: 0,
        spotsPerClass: 8,
        pricePerSpot: 30,
        fillRate: 80,
      })
    ).toBe(0);
    expect(
      calculateMonthlyEarnings({
        classesPerWeek: 10,
        spotsPerClass: 8,
        pricePerSpot: 30,
        fillRate: 0,
      })
    ).toBe(0);
  });

  test("100% fill produces the expected headline at defaults", () => {
    // 10 × 8 × (109.5/100) × 30 × 0.85 × 0.6 × 4.33 = 5803.0074
    expect(
      calculateMonthlyEarnings({
        classesPerWeek: 10,
        spotsPerClass: 8,
        pricePerSpot: 30,
        fillRate: 100,
      })
    ).toBe(5803);
  });
});

describe("pricing constants — lock values against accidental edits", () => {
  test("KP margin is 15%", () => {
    expect(KP_MARGIN).toBe(0.15);
  });

  test("partner share is 60%", () => {
    expect(PARTNER_SHARE).toBe(0.6);
  });

  test("capacity tiers match the spreadsheet", () => {
    expect(CAPACITY_TIERS).toEqual([
      { from: 0, to: 50, rate: 1.0 },
      { from: 50, to: 60, rate: 1.05 },
      { from: 60, to: 70, rate: 1.125 },
      { from: 70, to: 80, rate: 1.175 },
      { from: 80, to: 90, rate: 1.25 },
      { from: 90, to: 100, rate: 1.35 },
    ]);
  });
});
