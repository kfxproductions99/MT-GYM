"use client";

import { Flame, Globe2, Handshake, MoonStar, Utensils, Wallet } from "lucide-react";
import { useRef } from "react";
import { useReveal } from "@/components/ui/useReveal";
import { GYM_CONFIG } from "@/lib/gymConfig";
import { ZoneHeader } from "./ZoneHeader";

const CULTURE_PILLARS = [
  {
    icon: Flame,
    tag: "DESI IRON CULTURE",
    title: "Pakistani Bodybuilding Heritage",
    body: "Grounded in classic strength, heavy compound lifts, and real consistency—where showing up every evening matters more than fitness fads.",
  },
  {
    icon: Handshake,
    tag: "LOCAL BROTHERHOOD",
    title: "Supportive Gym Community",
    body: "Need a spot on bench press or advice on your deadlift setup? Train alongside motivated local lifters who push each other to improve.",
  },
  {
    icon: MoonStar,
    tag: "RAMADAN READY",
    title: GYM_CONFIG.timings.ramadan.heading,
    body: `${GYM_CONFIG.timings.ramadan.note}`,
  },
  {
    icon: Utensils,
    tag: "REALISTIC NUTRITION",
    title: "Pakistani Fitness & Diet Guidance",
    body: "Practical nutrition tips built around real Pakistani home food—chicken, eggs, daal, roti, chana, and milk—so your diet stays sustainable.",
  },
  {
    icon: Globe2,
    tag: "EASY COMMUNICATION",
    title: "Urdu & English Friendly",
    body: "Comfortable guidance in both Urdu and English so every member—beginner or experienced—understands routines and machine form clearly.",
  },
  {
    icon: Wallet,
    tag: "BUILT FOR PAKISTAN",
    title: "Accessible Local Packages",
    body: "Honest PKR monthly, quarterly, and annual rates starting from Rs. 1,500/month with clear bundle savings and seasonal offers.",
  },
] as const;

export function PakistaniExperienceZone() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  return (
    <section
      ref={root}
      id="zone-culture"
      data-zone="6"
      aria-labelledby="culture-title"
      className="relative px-5 py-28 md:px-10 md:py-36 lg:px-16"
    >
      <div className="mx-auto max-w-[1600px] lg:pr-24">
        <ZoneHeader
          number="07"
          kicker="The Pakistani Gym Experience"
          id="culture-title"
          title={
            <>
              International edge. <br />
              <span className="text-electric drop-shadow-[0_0_24px_rgba(0,163,255,0.45)]">
                Pakistani grit.
              </span>
            </>
          }
        >
          <p>
            MT GYM brings international black-and-electric-blue aesthetics together with the warmth, discipline, and
            real-world practicality of a Pakistani strength club.
          </p>
        </ZoneHeader>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CULTURE_PILLARS.map((item, i) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                data-reveal
                data-reveal-delay={i * 0.06}
                className="glass rounded-2xl p-6 transition hover:border-electric/55 hover:bg-navy/80"
              >
                <div className="flex items-center justify-between">
                  <span className="hud-label text-[10px] text-electric-soft">{item.tag}</span>
                  <Icon className="size-5 text-electric-soft" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-extrabold uppercase tracking-wide text-bone">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-bone/75">{item.body}</p>
              </article>
            );
          })}
        </div>

        {/* Editable Ramadan Timings Notice Card */}
        {GYM_CONFIG.timings.ramadan.enabled && (
          <div
            data-reveal
            className="glass-strong mt-8 flex flex-col justify-between gap-6 rounded-2xl border-electric/35 p-6 lg:flex-row lg:items-center"
          >
            <div>
              <p className="hud-label flex items-center gap-2 text-electric-soft">
                <MoonStar className="size-4" aria-hidden="true" />
                Seasonal Schedule (Editable)
              </p>
              <h3 className="mt-2 font-display text-2xl font-extrabold uppercase tracking-wide text-bone">
                Ramadan Workout Schedule
              </h3>
              <p className="mt-1 text-sm text-ash">{GYM_CONFIG.timings.ramadan.note}</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {GYM_CONFIG.timings.ramadan.slots.map((slot) => (
                <div key={slot.days} className="rounded-xl border border-electric/25 bg-charcoal/75 px-4 py-3">
                  <span className="hud-label block text-[10px] text-electric-soft">{slot.days}</span>
                  <span className="mt-1 block font-mono text-xs text-bone">{slot.time}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
