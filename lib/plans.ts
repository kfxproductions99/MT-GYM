export {
  GYM_CONFIG,
  calculatePlanPricing,
  formatPKR,
  buildWhatsAppUrl,
  type MembershipPlan,
  type PlanId,
  type PricingBreakdown,
  type PromoId,
  type PromotionOffer,
} from "./gymConfig";

import { GYM_CONFIG } from "./gymConfig";

export const CURRENCY = GYM_CONFIG.currency;
export const PLANS = GYM_CONFIG.plans;
export const PROMOTIONS = GYM_CONFIG.promotions;
export const HOURS = GYM_CONFIG.timings.regular;
export const RAMADAN_TIMINGS = GYM_CONFIG.timings.ramadan;
export const LOCATION = {
  line1: GYM_CONFIG.contact.addressLine1,
  line2: GYM_CONFIG.contact.addressLine2,
  phone: GYM_CONFIG.contact.phoneDisplay,
  mapQuery: GYM_CONFIG.contact.mapQuery,
  mapEmbedUrl: GYM_CONFIG.contact.mapEmbedUrl,
  isDemo: GYM_CONFIG.contact.isDemo,
};
