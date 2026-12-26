"use client";

import { gsap } from "gsap";
import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";
import { useLayoutEffect, useRef } from "react";
import { useBooking } from "@/components/booking/BookingProvider";
import { useScrollEngine } from "@/components/providers/LenisProvider";
import { MTLogo } from "@/components/ui/MTLogo";
import { GYM_CONFIG, formatPKR } from "@/lib/gymConfig";

const HERO_LINES = [
  { text: "MT GYM", className: "text-bone" },
  { text: "BUILD YOUR", className: "text-stroke-blue" },
  { text: "STRONGER SELF.", className: "text-electric" },
];

function Letters({ text }: { text: string }) {
  return (
    <>
      {text.split("").map((ch, i) => (
        <span key={i} className="kinetic-char inline-block will-change-transform">
          {ch === " " ? "\u00A0" : ch}
        </span>
      ))}
    </>
  );
}

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const { reducedMotion, scrollToZone } = useScrollEngine();
  const { openBooking } = useBooking();

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.from("[data-hero-fade]", { autoAlpha: 0, duration: 0.6, stagger: 0.05 });
        return;
      }
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from(".kinetic-char", { yPercent: 110, rotate: 4, duration: 1.15, stagger: 0.025 }, 0.1)
        .from("[data-hero-fade]", { autoAlpha: 0, y: 20, duration: 0.9, stagger: 0.08 }, 0.55);

      gsap.to("[data-hero-title]", {
        yPercent: -14,
        autoAlpha: 0.2,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
      });
    }, el);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={root}
      id="zone-welcome"
      data-zone="0"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col justify-end px-5 pb-24 pt-28 md:px-10 md:pb-16 md:pt-32 lg:px-16"
    >
      {/* Subtle electric-blue radial ambient glow behind hero copy */}
      <div
        className="pointer-events-none absolute -left-24 bottom-12 size-96 rounded-full bg-electric/15 blur-[120px]"
        aria-hidden="true"
      />

      <div className="mx-auto w-full max-w-[1600px]">
        {/* Animated MT GYM badge + location / promo pill */}
        <div data-hero-fade className="mb-6 flex flex-wrap items-center gap-3">
          <div className="glass inline-flex items-center gap-3 rounded-full px-3.5 py-1.5 pr-4">
            <MTLogo className="size-7" animated />
            <span className="hud-label text-electric-soft">01 · Welcome to MT GYM</span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-electric/35 bg-electric/10 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-electric-soft">
            <Sparkles className="size-3.5" aria-hidden="true" />
            Grand Opening 20% OFF · Eid Special 15% OFF
          </span>
        </div>

        <h1
          id="hero-title"
          data-hero-title
          data-zone-heading
          tabIndex={-1}
          className="font-display text-kinetic font-black uppercase leading-[0.84] tracking-[-0.01em]"
        >
          {HERO_LINES.map((line) => (
            <span key={line.text} aria-hidden="true" className={`kinetic-line ${line.className}`}>
              <Letters text={line.text} />
            </span>
          ))}
          <span className="sr-only">{GYM_CONFIG.brand.heroHeading}</span>
        </h1>

        <div className="mt-8 flex flex-col gap-8 lg:mt-10 lg:flex-row lg:items-end lg:justify-between">
          <div data-hero-fade className="max-w-xl space-y-4">
            <p className="text-lead leading-relaxed text-bone/90">
              &ldquo;{GYM_CONFIG.brand.heroSubheading}&rdquo;
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-ash sm:text-sm">
              <span>
                <strong className="text-bone">
                  {GYM_CONFIG.contact.addressLine1}, {GYM_CONFIG.contact.addressLine2}
                </strong>{" "}
                {GYM_CONFIG.contact.isDemo && (
                  <span className="ml-1 rounded bg-electric/20 px-1.5 py-0.5 font-mono text-[10px] text-electric-soft">
                    DEMO
                  </span>
                )}
              </span>
              <span aria-hidden="true" className="text-electric">
                •
              </span>
              <span>Mon–Sat: 6 AM – 11 PM</span>
            </div>
          </div>

          <div data-hero-fade className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => openBooking({ visitType: "membership", plan: "quarterly" })}
              className="neon-btn group inline-flex items-center gap-2 rounded-full px-7 py-4 font-semibold"
            >
              Join Now
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollToZone(1)}
              className="group inline-flex items-center gap-2 rounded-full border border-electric/35 bg-navy/60 px-7 py-4 font-semibold text-bone backdrop-blur transition hover:border-electric hover:bg-navy"
            >
              Explore Our Gym
              <ArrowDown className="size-4 text-electric-soft transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Quick Membership Info Strip */}
        <div
          data-hero-fade
          className="mt-8 grid gap-3 sm:grid-cols-3 lg:max-w-4xl"
          aria-label="Quick membership overview"
        >
          {GYM_CONFIG.plans.map((plan) => {
            const savings = plan.originalPrice - plan.price;
            return (
              <button
                key={plan.id}
                type="button"
                onClick={() => scrollToZone(4)}
                className={`glass group flex items-center justify-between rounded-xl px-4 py-3 text-left transition hover:border-electric/60 ${
                  plan.highlight ? "border-electric/50 shadow-[0_0_24px_-10px_rgba(0,163,255,0.65)]" : ""
                }`}
              >
                <div>
                  <span className="hud-label block text-[10px] text-electric-soft">
                    {plan.highlight ?? plan.durationLabel}
                  </span>
                  <span className="font-display text-xl font-extrabold uppercase tracking-wide text-bone">
                    {plan.name}
                  </span>
                </div>
                <div className="text-right">
                  <span className="block font-display text-2xl font-black text-bone">
                    {formatPKR(plan.price)}
                  </span>
                  <span className="font-mono text-[10px] text-ash">
                    {savings > 0 ? (
                      <span className="text-electric-soft">Save {formatPKR(savings)}</span>
                    ) : (
                      plan.cadence
                    )}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
