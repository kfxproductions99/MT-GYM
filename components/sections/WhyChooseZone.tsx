"use client";

import { BadgeCheck, Banknote, Compass, Dumbbell, ShieldCheck, Users } from "lucide-react";
import { useRef } from "react";
import { useReveal } from "@/components/ui/useReveal";
import { ZoneHeader } from "./ZoneHeader";

const REASONS = [
  {
    icon: Dumbbell,
    title: "Modern Equipment",
    badge: "Quality Iron",
    body: "Well-maintained dumbbells, Olympic barbells, squat racks, bench stations, cable towers, and commercial treadmills.",
  },
  {
    icon: Banknote,
    title: "Affordable Memberships",
    badge: "Starting Rs. 1,500",
    body: "Transparent PKR pricing with built-in Quarterly (Save Rs. 500) and Annual (Save Rs. 4,000) savings plus seasonal offers.",
  },
  {
    icon: Users,
    title: "Friendly Gym Environment",
    badge: "Zero Ego",
    body: "Welcoming local brotherhood where beginners and experienced lifters train side by side with mutual respect.",
  },
  {
    icon: Compass,
    title: "Personal Fitness Guidance",
    badge: "Urdu & English",
    body: "Clear orientation on machine adjustments, exercise splits, and form basics so you never feel lost on the floor.",
  },
  {
    icon: ShieldCheck,
    title: "Clean Training Space",
    badge: "Daily Upkeep",
    body: "Sanitized rubber floors, racked weights, tidy bench zones, and fresh airflow so every session feels sharp.",
  },
  {
    icon: BadgeCheck,
    title: "Consistent Support",
    badge: "Goal Focused",
    body: "Built to keep you accountable through 12-week transformation blocks, Ramadan adjustments, and steady strength gains.",
  },
] as const;

export function WhyChooseZone() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  return (
    <section
      ref={root}
      id="zone-why"
      data-zone="3"
      aria-labelledby="why-title"
      className="relative px-5 py-28 md:px-10 md:py-36 lg:px-16"
    >
      <div className="mx-auto max-w-[1600px] lg:pr-24">
        <ZoneHeader
          number="04"
          kicker="Why Choose MT GYM?"
          id="why-title"
          title={
            <>
              Standard of a <br />
              <span className="text-electric drop-shadow-[0_0_24px_rgba(0,163,255,0.45)]">
                modern club.
              </span>
            </>
          }
        >
          <p>
            No flashy gimmicks—just a clean, serious, and supportive fitness environment designed for consistent long-term
            progress in Pakistan.
          </p>
        </ZoneHeader>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((r, i) => {
            const Icon = r.icon;
            return (
              <li
                key={r.title}
                data-reveal
                data-reveal-delay={i * 0.06}
                className="glass group relative rounded-2xl p-6 transition duration-300 hover:border-electric/60 hover:bg-navy/85"
              >
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-xl bg-electric/15 text-electric-soft ring-1 ring-electric/30 transition group-hover:shadow-[0_0_20px_rgba(0,163,255,0.45)]">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-electric/25 bg-charcoal/70 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-electric-soft">
                    {r.badge}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-extrabold uppercase tracking-wide text-bone">
                  {r.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-bone/75">{r.body}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
