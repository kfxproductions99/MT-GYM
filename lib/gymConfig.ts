/**
 * CENTRAL MT GYM CONFIGURATION FILE
 * ============================================================================
 * Edit every business detail, demo flag, pricing tier, promotion, timing,
 * and social link here. All sections, cards, forms, and WhatsApp links read
 * directly from this single source of truth.
 *
 * PRE-LAUNCH CHECKLIST:
 * 1. Set `contact.isDemo` to `false` once you replace the demo number & address.
 * 2. Update `contact.phoneDisplay`, `contact.phoneHref`, and `contact.whatsappDigits`.
 * 3. Update `contact.addressLine1`, `contact.addressLine2`, `contact.mapQuery`, and `contact.mapEmbedUrl`.
 * 4. Add your real Instagram / Facebook URLs in `contact.social` (leave "" if unused).
 * 5. Review `timings.ramadan` before Ramadan begins.
 */

export type PlanId = "monthly" | "quarterly" | "annual";
export type PromoId = "none" | "eid" | "opening" | "friend";

export interface MembershipPlan {
  id: PlanId;
  name: string;
  durationLabel: string;
  cadence: string;
  months: number;
  /** Standard rate before plan bundle savings (in PKR). */
  originalPrice: number;
  /** Plan price after built-in bundle savings (in PKR). */
  price: number;
  blurb: string;
  features: readonly string[];
  highlight?: string;
}

export interface PromotionOffer {
  id: Exclude<PromoId, "none">;
  title: string;
  badge: string;
  /** Numeric percentage discount when applicable; null for custom/reception-quoted offers. */
  discountPercent: number | null;
  tagline: string;
  description: string;
  /** Visual countdown status label — intentionally avoids inventing a fake expiry date. */
  statusLabel: string;
}

export interface PricingBreakdown {
  originalPrice: number;
  basePlanPrice: number;
  planSavings: number;
  promoDiscountAmount: number;
  finalPrice: number;
  totalSavings: number;
  perMonthEffective: number;
  hasPromoPercentage: boolean;
  promoLabel: string | null;
}

export const GYM_CONFIG = {
  brand: {
    name: "MT GYM",
    heroHeading: "MT GYM — BUILD YOUR STRONGER SELF.",
    heroSubheading:
      "Your fitness journey starts here. Train harder, get stronger and become the best version of yourself.",
    shortDescription:
      "A modern Pakistani strength, bodybuilding, and conditioning club built for disciplined training, real results, and an uplifting local fitness community.",
    copyright: "© 2026 MT GYM. All Rights Reserved.",
  },

  contact: {
    /**
     * DEMO SAFETY FLAG:
     * When `true`, demo badges are shown and WhatsApp / booking actions prepare
     * an on-screen enquiry preview instead of dispatching to the demo number.
     * Set to `false` after entering the real MT GYM phone & WhatsApp number.
     */
    isDemo: true,
    demoBadgeText: "DEMO DETAILS — EDIT IN lib/gymConfig.ts BEFORE LAUNCH",
    phoneDisplay: "+92 300 0000000",
    phoneHref: "+923000000000",
    whatsappDigits: "923000000000",
    defaultWhatsAppMessage:
      "Assalamualaikum! I want to know about MT GYM membership packages.",
    addressLine1: "Main GT Road",
    addressLine2: "Jhelum, Pakistan",
    city: "Jhelum",
    mapQuery: "Main+GT+Road,+Jhelum,+Pakistan",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Main%20GT%20Road,%20Jhelum,%20Pakistan&t=&z=14&ie=UTF8&iwloc=&output=embed",
    social: {
      /** Leave empty strings until real MT GYM social URLs are ready. */
      instagramUrl: "",
      facebookUrl: "",
    },
  },

  timings: {
    regular: [
      { days: "Monday – Saturday", time: "6:00 AM – 11:00 PM" },
      { days: "Sunday", time: "8:00 AM – 12:00 PM" },
    ],
    ramadan: {
      enabled: true,
      heading: "Ramadan Workout Timings",
      note: "Editable Ramadan schedule — update exact Sehri & Post-Iftar slots in lib/gymConfig.ts before Ramadan.",
      slots: [
        { days: "Morning Session", time: "Editable (e.g. Pre-Sehri / Morning)" },
        { days: "Post-Iftar – Late Night", time: "Editable (e.g. After Iftar – Late)" },
      ],
    },
  },

  currency: "Rs.",

  plans: [
    {
      id: "monthly",
      name: "Monthly",
      durationLabel: "1 Month",
      cadence: "/ Month",
      months: 1,
      originalPrice: 1500,
      price: 1500,
      blurb: "Flexible month-to-month access to the full training floor and cardio zone.",
      features: [
        "Full access to dumbbells, barbells & racks",
        "Bench press, chest, back & leg machines",
        "Commercial treadmill & cardio floor access",
        "Clean locker & drinking water facilities",
      ],
    },
    {
      id: "quarterly",
      name: "Quarterly",
      durationLabel: "3 Months",
      cadence: "/ 3 Months",
      months: 3,
      originalPrice: 4500,
      price: 4000,
      highlight: "Recommended",
      blurb: "Our top 3-month block for noticeable muscle growth, fat loss, and consistent routine.",
      features: [
        "Everything in Monthly membership",
        "Save Rs. 500 vs paying month-by-month",
        "Structured 12-week beginner or strength split",
        "Urdu & English guidance on equipment form",
      ],
    },
    {
      id: "annual",
      name: "Annual",
      durationLabel: "12 Months",
      cadence: "/ Year",
      months: 12,
      originalPrice: 18000,
      price: 14000,
      blurb: "Full-year commitment for dedicated lifters locking in the highest annual savings.",
      features: [
        "Everything in Quarterly membership",
        "Save Rs. 4,000 vs standard monthly rate",
        "Year-round access across all strength & cardio zones",
        "Priority guidance for transformation goals",
      ],
    },
  ] satisfies readonly MembershipPlan[],

  promotions: [
    {
      id: "eid",
      title: "Eid Special",
      badge: "15% OFF",
      discountPercent: 15,
      tagline: "Celebrate Eid with stronger habits",
      description:
        "Enjoy 15% OFF on your Monthly, Quarterly, or Annual membership package during the Eid Special offer.",
      statusLabel: "ACTIVE PROMO · SET EXPIRY IN CONFIG",
    },
    {
      id: "opening",
      title: "Grand Opening",
      badge: "20% OFF",
      discountPercent: 20,
      tagline: "Highest limited-time launch savings",
      description:
        "Lock in 20% OFF as part of our Grand Opening offer across all 3 membership tiers.",
      statusLabel: "LIMITED-TIME LAUNCH OFFER · SET EXPIRY IN CONFIG",
    },
    {
      id: "friend",
      title: "Bring a Friend",
      badge: "Special Discount",
      discountPercent: null,
      tagline: "Train together, grow stronger",
      description:
        "Bring a workout partner and unlock a special pair membership discount at MT GYM reception.",
      statusLabel: "PARTNER OFFER · QUOTED AT RECEPTION",
    },
  ] satisfies readonly PromotionOffer[],
} as const;

/** Formats an integer PKR amount with commas, e.g. `Rs. 4,000`. */
export function formatPKR(amount: number): string {
  return `${GYM_CONFIG.currency} ${Math.round(amount).toLocaleString("en-PK")}`;
}

/**
 * Computes exact PKR pricing for any plan combined with an optional promotion.
 * Percentages apply cleanly to the plan's listed rate, and totalSavings
 * reflects the full reduction from the plan's original price.
 */
export function calculatePlanPricing(plan: MembershipPlan, promoId: PromoId): PricingBreakdown {
  const planSavings = Math.max(0, plan.originalPrice - plan.price);
  const promo = promoId === "none" ? undefined : GYM_CONFIG.promotions.find((p) => p.id === promoId);

  let promoDiscountAmount = 0;
  let hasPromoPercentage = false;
  let promoLabel: string | null = null;

  if (promo) {
    if (typeof promo.discountPercent === "number" && promo.discountPercent > 0) {
      promoDiscountAmount = Math.round((plan.price * promo.discountPercent) / 100);
      hasPromoPercentage = true;
      promoLabel = `${promo.title} (${promo.badge})`;
    } else {
      promoLabel = `${promo.title} (${promo.badge})`;
    }
  }

  const finalPrice = Math.max(0, plan.price - promoDiscountAmount);
  const totalSavings = Math.max(0, plan.originalPrice - finalPrice);
  const perMonthEffective = Math.round(finalPrice / plan.months);

  return {
    originalPrice: plan.originalPrice,
    basePlanPrice: plan.price,
    planSavings,
    promoDiscountAmount,
    finalPrice,
    totalSavings,
    perMonthEffective,
    hasPromoPercentage,
    promoLabel,
  };
}

/** Builds a WhatsApp link with URI-encoded text for the configured number. */
export function buildWhatsAppUrl(message: string): string {
  const digits = GYM_CONFIG.contact.whatsappDigits.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
