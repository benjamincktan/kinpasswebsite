/**
 * Dynamic pricing engine — shared between the partner earnings calculator
 * and any other place that needs to project partner payouts.
 *
 * Source of truth: Ben's "Dynamic Pricing Engine" spreadsheet (2026).
 *
 * Pipeline (per filled slot):
 *   list price → KP margin → partner share × capacity bracket multiplier
 *
 * Capacity multipliers are PROGRESSIVE (tax-bracket style): each slice of
 * fill rate earns at its own tier rate, then summed. Higher rates apply
 * only to the incremental slots beyond each threshold — not retroactively.
 */

export const KP_MARGIN = 0.15; // KINPASS takes 15% off the partner's list price
export const PARTNER_SHARE = 0.6; // Partner receives 60% of KP revenue
export const WEEKS_PER_MONTH = 4.33; // Average weeks in a calendar month

export const CAPACITY_TIERS = [
  { from: 0, to: 50, rate: 1.0 },
  { from: 50, to: 60, rate: 1.05 },
  { from: 60, to: 70, rate: 1.125 },
  { from: 70, to: 80, rate: 1.175 },
  { from: 80, to: 90, rate: 1.25 },
  { from: 90, to: 100, rate: 1.35 },
] as const;

/**
 * Given a fill rate (0-100), return the weighted capacity — a number on a
 * 0-109.5 scale where each percentage point of fill is multiplied by the
 * bracket rate it falls into. Divide by 100 to get the effective fill
 * rate equivalent for the base payout formula.
 *
 * Example: fill=75 → 50×1.00 + 10×1.05 + 10×1.125 + 5×1.175 = 77.625
 */
export function weightedFill(fillRate: number): number {
  const clamped = Math.max(0, Math.min(100, fillRate));
  let weighted = 0;
  for (const tier of CAPACITY_TIERS) {
    if (clamped <= tier.from) break;
    const sliceWidth = Math.min(clamped, tier.to) - tier.from;
    weighted += sliceWidth * tier.rate;
  }
  return weighted;
}

export interface MonthlyEarningsInput {
  classesPerWeek: number;
  spotsPerClass: number;
  pricePerSpot: number; // RM, partner's list price
  fillRate: number; // 0-100 (%)
}

/**
 * Calculate the partner's projected monthly payout in RM using the
 * progressive dynamic pricing engine. Returns a rounded integer.
 */
export function calculateMonthlyEarnings({
  classesPerWeek,
  spotsPerClass,
  pricePerSpot,
  fillRate,
}: MonthlyEarningsInput): number {
  return Math.round(
    classesPerWeek *
      spotsPerClass *
      (weightedFill(fillRate) / 100) *
      pricePerSpot *
      (1 - KP_MARGIN) *
      PARTNER_SHARE *
      WEEKS_PER_MONTH
  );
}
