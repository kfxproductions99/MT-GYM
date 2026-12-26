"use client";

import { Check, Flame, MessageCircle, Sparkles, Tag, Timer, Users } from "lucide-react";
import { useRef, useState } from "react";
import { useBooking } from "@/components/booking/BookingProvider";
import { useReveal } from "@/components/ui/useReveal";
import { useWhatsApp } from "@/components/whatsapp/WhatsAppProvider";
import {
  GYM_CONFIG,
  calculatePlanPricing,
  formatPKR,
  type PlanId,
  type PromoId,
} from "@/lib/gymConfig";
import { ZoneHeader } from "./ZoneHeader";

const PROMO_ICONS = {
  eid: Sparkles,
  opening: Flame,
  friend: Users,
} as const;

export function MembershipZone() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);
  const { openBooking } = useBooking();
  const { openWhatsApp } = useWhatsApp();
  const [selectedPlan, setSelectedPlan] = useState<PlanId>("quarterly");
  const [activePromo, setActivePromo] = useState<PromoId>("none");

  const activePromoObj =
    activePromo === "none" ? null : GYM_CONFIG.promotions.find((p) => p.id === activePromo) ?? null;

  return (
    <section
      ref={root}
      id="zone-membership"
      data-zone="4"
      aria-labelledby="membership-title"
      className="relative px-5 py-28 md:px-10 md:py-36 lg:px-16"
    >
      <div className="mx-auto max-w-[1600px] md:pr-20 lg:pr-28">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <ZoneHeader
            number="05"
            kicker="Membership Plans & Offers"
            id="membership-title"
            title={
              <>
                Simple PKR plans. <br />
                <span className="text-electric drop-shadow-[0_0_24px_rgba(0,163,255,0.45)]">
                  Real value.
                </span>
              </>
            }
          >
            <p>
              Choose the membership duration that fits your training commitment. Preview seasonal offers below to
              calculate exact Pakistani Rupee savings before joining.
            </p>
          </ZoneHeader>

          {/* Top promotional highlight strip */}
          <div
            data-reveal
            className="glass flex items-center gap-3 rounded-2xl border-electric/45 px-5 py-3.5 shadow-[0_0_30px_-12px_rgba(0,163,255,0.65)]"
          >
            <Tag className="size-5 shrink-0 text-electric-soft" aria-hidden="true" />
            <div className="text-xs leading-snug">
              <p className="font-mono uppercase tracking-wider text-electric-soft">Active Promotions</p>
              <p className="mt-0.5 text-bone">
                Grand Opening <strong>20% OFF</strong> · Eid Special <strong>15% OFF</strong> · Bring a Friend
              </p>
            </div>
          </div>
        </div>

        {/* Limited-Time Offers Section (countdown-style aesthetic without fabricated expiry date) */}
        <div
          data-reveal
          className="glass-strong relative mt-10 overflow-hidden rounded-3xl p-6 sm:p-8"
          aria-label="Special limited-time offers"
        >
          <div
            className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-electric/15 blur-[90px]"
            aria-hidden="true"
          />

          <div className="flex flex-col justify-between gap-6 border-b border-electric/15 pb-6 lg:flex-row lg:items-center">
            <div>
              <p className="hud-label flex items-center gap-2 text-electric-soft">
                <Timer className="size-4" aria-hidden="true" />
                Special Limited-Time Offers
              </p>
              <h3 className="mt-2 font-display text-3xl font-black uppercase tracking-wide text-bone sm:text-4xl">
                Unlock Extra Membership Savings
              </h3>
              <p className="mt-1 text-sm text-ash">
                Click any offer below to preview the exact discounted PKR total on every membership plan.
              </p>
            </div>

            {/* Countdown-style visual frame (honest: no invented expiry date) */}
            <div className="flex flex-col items-start lg:items-end">
              <span className="hud-label mb-2 text-[10px] text-electric-soft">
                Offer Window · Set Expiry Date in Config
              </span>
              <div className="flex items-center gap-2" aria-label="Limited-time offer status indicator">
                {[
                  { val: "LIVE", unit: "STATUS" },
                  { val: "20%", unit: "MAX OFF" },
                  { val: "PKR", unit: "CURRENCY" },
                  { val: "MT", unit: "GYM" },
                ].map((slot) => (
                  <div
                    key={slot.unit}
                    className="flex min-w-[3.7rem] flex-col items-center rounded-xl border border-electric/35 bg-charcoal/90 px-2.5 py-2 shadow-[0_0_18px_-8px_rgba(0,163,255,0.65)]"
                  >
                    <span className="font-mono text-sm font-bold tracking-wider text-electric-soft sm:text-base">
                      {slot.val}
                    </span>
                    <span className="font-mono text-[9px] tracking-widest text-ash">{slot.unit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {GYM_CONFIG.promotions.map((promo) => {
              const Icon = PROMO_ICONS[promo.id];
              const isSelected = activePromo === promo.id;
              return (
                <button
                  key={promo.id}
                  type="button"
                  onClick={() => setActivePromo((prev) => (prev === promo.id ? "none" : promo.id))}
                  aria-pressed={isSelected}
                  className={`group flex flex-col justify-between rounded-2xl border p-5 text-left transition-all ${
                    isSelected
                      ? "border-electric bg-electric/15 shadow-[0_0_32px_-12px_rgba(0,163,255,0.8)]"
                      : "border-electric/20 bg-charcoal/60 hover:border-electric/50"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 font-display text-2xl font-extrabold uppercase tracking-wide text-bone">
                        <Icon className="size-5 text-electric-soft" aria-hidden="true" />
                        {promo.title}
                      </span>
                      <span className="rounded-full bg-electric px-3 py-1 font-mono text-xs font-bold text-charcoal shadow-[0_0_16px_rgba(0,163,255,0.6)]">
                        {promo.badge}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-bone/80">{promo.description}</p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-bone/10 pt-3">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-ash">
                      {promo.statusLabel}
                    </span>
                    <span className="font-mono text-xs font-semibold text-electric-soft">
                      {isSelected ? "Applied ✓" : "Preview →"}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {activePromo !== "none" && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-electric/30 bg-charcoal/80 px-4 py-2.5 text-xs">
              <span className="text-bone">
                Previewing <strong className="text-electric-soft">{activePromoObj?.title}</strong> ({activePromoObj?.badge})
                across all membership cards below.
              </span>
              <button
                type="button"
                onClick={() => setActivePromo("none")}
                className="font-mono uppercase tracking-wider text-electric-soft underline-offset-4 hover:underline"
              >
                Reset to Standard Plan Rates
              </button>
            </div>
          )}
        </div>

        {/* 3 PKR Pricing Cards */}
        <fieldset className="mt-10">
          <legend className="sr-only">Choose an MT GYM membership plan</legend>
          <div className="grid gap-5 md:grid-cols-3">
            {GYM_CONFIG.plans.map((plan, i) => {
              const isSelected = selectedPlan === plan.id;
              const isRecommended = Boolean(plan.highlight);
              const pricing = calculatePlanPricing(plan, activePromo);

              const whatsappMessage = [
                `Assalamualaikum! I want to enquire about the *${plan.name} (${plan.durationLabel})* membership at MT GYM.`,
                `• Plan Price: ${formatPKR(pricing.finalPrice)} ${plan.cadence}`,
                pricing.totalSavings > 0 ? `• Total Savings: ${formatPKR(pricing.totalSavings)}` : null,
                pricing.promoLabel ? `• Offer Selected: ${pricing.promoLabel}` : null,
                `Please share joining details.`,
              ]
                .filter(Boolean)
                .join("\n");

              return (
                <div
                  key={plan.id}
                  data-reveal
                  data-reveal-delay={i * 0.08}
                  className={`relative flex flex-col justify-between rounded-3xl border p-7 transition-all duration-300 ${
                    isRecommended || isSelected
                      ? "glass-strong neon-card-active md:-translate-y-2"
                      : "glass border-electric/20 hover:border-electric/55"
                  }`}
                >
                  <div>
                    {/* Recommended & Promo Badges */}
                    <div className="flex min-h-7 flex-wrap items-center justify-between gap-2">
                      {isRecommended ? (
                        <span className="neon-btn rounded-full px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest">
                          ★ Recommended
                        </span>
                      ) : (
                        <span className="hud-label text-[10px] text-ash">{plan.durationLabel}</span>
                      )}

                      {pricing.totalSavings > 0 && (
                        <span className="rounded-full border border-electric/45 bg-electric/15 px-3 py-1 font-mono text-[11px] font-semibold text-electric-soft">
                          Save {formatPKR(pricing.totalSavings)}
                        </span>
                      )}
                    </div>

                    {/* Radio selection header */}
                    <label className="mt-5 flex cursor-pointer items-center justify-between gap-3">
                      <input
                        type="radio"
                        name="mt-plan"
                        value={plan.id}
                        checked={isSelected}
                        onChange={() => setSelectedPlan(plan.id)}
                        className="sr-only"
                      />
                      <span className="font-display text-3xl font-black uppercase tracking-wide text-bone">
                        {plan.name}
                      </span>
                      <span
                        className={`grid size-6 place-items-center rounded-full border transition ${
                          isSelected
                            ? "border-electric bg-electric text-charcoal shadow-[0_0_12px_#00a3ff]"
                            : "border-bone/30"
                        }`}
                        aria-hidden="true"
                      >
                        {isSelected && <Check className="size-3.5" strokeWidth={3} />}
                      </span>
                    </label>

                    {/* Original + Discounted PKR Price Block */}
                    <div className="mt-5 border-b border-bone/10 pb-5">
                      {pricing.originalPrice > pricing.finalPrice && (
                        <div className="flex flex-wrap items-center gap-2 text-sm">
                          <span className="whitespace-nowrap text-ash line-through">
                            {formatPKR(pricing.originalPrice)}
                          </span>
                          <span className="font-mono text-xs text-electric-soft">
                            {pricing.hasPromoPercentage
                              ? `Includes ${pricing.promoLabel}`
                              : `Bundle Discount Applied`}
                          </span>
                        </div>
                      )}

                      <div className="mt-1 flex flex-wrap items-baseline gap-2">
                        <span className="font-display text-5xl font-black tracking-tight text-bone sm:text-6xl">
                          {formatPKR(pricing.finalPrice)}
                        </span>
                        <span className="text-sm font-medium text-ash">{plan.cadence}</span>
                      </div>

                      <div className="mt-2 flex flex-wrap items-center gap-2 font-mono text-xs text-ash">
                        <span>≈ {formatPKR(pricing.perMonthEffective)} / Month</span>
                        {activePromo === "friend" && (
                          <span className="rounded bg-electric/15 px-2 py-0.5 text-[10px] text-electric-soft">
                            + Pair Discount on Enquiry
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-bone/80">{plan.blurb}</p>

                    <ul className="mt-5 space-y-2.5">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5 text-sm text-bone/90">
                          <Check className="mt-0.5 size-4 shrink-0 text-electric-soft" aria-hidden="true" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Card CTAs: Join + WhatsApp Enquiry */}
                  <div className="mt-7 flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedPlan(plan.id);
                        openBooking({ visitType: "membership", plan: plan.id });
                      }}
                      className={
                        isRecommended || isSelected
                          ? "neon-btn w-full rounded-full px-5 py-3.5 text-sm font-semibold"
                          : "w-full rounded-full border border-electric/40 bg-navy/80 px-5 py-3.5 text-sm font-semibold text-bone transition hover:border-electric hover:bg-electric/15"
                      }
                    >
                      Join {plan.name} — {formatPKR(pricing.finalPrice)}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        openWhatsApp({
                          title: `${plan.name} Membership Enquiry`,
                          message: whatsappMessage,
                        })
                      }
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-bone/15 bg-charcoal/70 px-5 py-2.5 text-xs font-semibold text-bone transition hover:border-electric/60 hover:text-electric-soft"
                    >
                      <MessageCircle className="size-4 text-electric-soft" aria-hidden="true" />
                      WhatsApp Enquiry
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </fieldset>
      </div>
    </section>
  );
}
