"use client";

import { Activity, ArrowUpRight, Cable, Dumbbell, Layers, Shield, Target } from "lucide-react";
import { useRef } from "react";
import { useReveal } from "@/components/ui/useReveal";
import { ZoneHeader } from "./ZoneHeader";

const EQUIPMENT_LIST = [
  {
    icon: Dumbbell,
    tag: "FREE WEIGHTS",
    title: "Dumbbells & Barbells",
    body: "Heavy-duty hex & pro-style dumbbells alongside Olympic barbells built for chest, arms, shoulders, and compound lifts.",
  },
  {
    icon: Layers,
    tag: "CHEST & PRESS",
    title: "Bench Press Stations",
    body: "Flat, incline, and decline Olympic bench press stations engineered with solid spotter catchers and heavy steel frames.",
  },
  {
    icon: Shield,
    tag: "COMPOUND LIFTING",
    title: "Squat Racks",
    body: "Full power & half squat racks with adjustable J-hooks and safety bars for confident squats, overhead presses, and rack pulls.",
  },
  {
    icon: Cable,
    tag: "ISOLATION & FLOW",
    title: "Cable Machines",
    body: "Dual-pulley cable crossover towers, lat pulldowns, and seated row stacks for smooth, constant tension.",
  },
  {
    icon: Activity,
    tag: "ENDURANCE DECK",
    title: "Commercial Treadmills",
    body: "High-horsepower incline treadmills for fat-burn sessions, stamina work, and steady-state cardio.",
  },
  {
    icon: Target,
    tag: "UPPER & LOWER",
    title: "Chest, Back & Leg Machines",
    body: "Plate-loaded chest press, pec deck, T-bar rows, leg press, leg curl, and calf machines for complete bodybuilding splits.",
  },
] as const;

const FLOOR_HIGHLIGHTS = [
  { value: "100%", label: "Commercial Grade Iron" },
  { value: "7+", label: "Core Machine Zones" },
  { value: "6 AM–11 PM", label: "Mon–Sat Floor Access" },
];

export function TrainingFloorZone() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  return (
    <section
      ref={root}
      id="zone-floor"
      data-zone="1"
      aria-labelledby="floor-title"
      className="relative px-5 py-28 md:px-10 md:py-36 lg:px-16"
    >
      <div className="mx-auto max-w-[1600px] lg:pr-24">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <ZoneHeader
            number="02"
            kicker="Our Gym · Training Floor"
            id="floor-title"
            title={
              <>
                Built for serious <br />
                <span className="text-electric drop-shadow-[0_0_24px_rgba(0,163,255,0.45)]">
                  weight training.
                </span>
              </>
            }
          >
            <p>
              Step onto a focused, athletic Pakistani training floor stocked with heavy iron, solid benches, squat racks,
              cable towers, and commercial cardio machines—everything you need to build strength without distractions.
            </p>
          </ZoneHeader>

          <dl data-reveal className="glass grid grid-cols-3 gap-4 rounded-2xl p-5 sm:gap-8 sm:px-7">
            {FLOOR_HIGHLIGHTS.map((s) => (
              <div key={s.label} className="flex flex-col-reverse">
                <dt className="hud-label mt-1 text-[10px] text-ash">{s.label}</dt>
                <dd className="font-display text-3xl font-black text-bone sm:text-4xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Realistic equipment grid */}
        <ul
          className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          aria-label="MT GYM training floor equipment"
        >
          {EQUIPMENT_LIST.map((item, i) => {
            const Icon = item.icon;
            return (
              <li
                key={item.title}
                data-reveal
                data-reveal-delay={i * 0.06}
                className="glass group relative overflow-hidden rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-electric/60 hover:shadow-[0_20px_60px_-25px_rgba(0,163,255,0.5)]"
              >
                <span
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric/60 to-transparent opacity-0 transition group-hover:opacity-100"
                  aria-hidden="true"
                />
                <div className="flex items-center justify-between">
                  <span className="hud-label text-[10px] text-electric-soft">{item.tag}</span>
                  <span className="grid size-9 place-items-center rounded-xl bg-electric/10 text-electric-soft ring-1 ring-electric/25 transition group-hover:bg-electric group-hover:text-charcoal">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="mt-4 flex items-center gap-1.5 font-display text-2xl font-extrabold uppercase tracking-wide text-bone">
                  {item.title}
                  <ArrowUpRight className="size-4 text-electric opacity-0 transition group-hover:opacity-100" aria-hidden="true" />
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-bone/75">{item.body}</p>
              </li>
            );
          })}
        </ul>

        <p data-reveal className="hud-label mt-8 flex items-center gap-2.5 text-ash">
          <span className="size-2 rounded-full bg-electric shadow-[0_0_10px_#00a3ff]" aria-hidden="true" />
          Professional weight-training environment · Organized racks · Heavy rubber flooring
        </p>
      </div>
    </section>
  );
}
