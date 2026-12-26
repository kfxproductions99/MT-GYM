"use client";

import {
  Activity,
  Award,
  Clock,
  Dumbbell,
  Flame,
  HeartPulse,
  Sparkles,
  UserCheck,
  type LucideIcon,
} from "lucide-react";
import { useId, useRef, useState } from "react";
import { useBooking } from "@/components/booking/BookingProvider";
import { useReveal } from "@/components/ui/useReveal";
import { GYM_CONFIG } from "@/lib/gymConfig";
import { ZoneHeader } from "./ZoneHeader";

interface Program {
  id: string;
  name: string;
  icon: LucideIcon;
  tagline: string;
  description: string;
  focus: string[];
  intensity: number;
}

const PROGRAMS: readonly Program[] = [
  {
    id: "muscle-building",
    name: "Muscle Building",
    icon: Dumbbell,
    tagline: "Hypertrophy & lean mass",
    description:
      "Classic push-pull-legs and bro-split bodybuilding routines focused on progressive overload with dumbbells, barbells, and cable machines.",
    focus: ["Chest & Back", "Arms & Shoulders", "Progressive Overload"],
    intensity: 4,
  },
  {
    id: "weight-loss",
    name: "Weight Loss",
    icon: Flame,
    tagline: "Sustainable fat burn",
    description:
      "Structured calorie-burning circuits pairing resistance training with incline treadmill intervals and practical desi meal adjustments.",
    focus: ["Fat Loss", "Cardio Intervals", "Calorie Deficit"],
    intensity: 5,
  },
  {
    id: "strength-training",
    name: "Strength Training",
    icon: Award,
    tagline: "Squat. Bench. Deadlift.",
    description:
      "Heavy compound barbell progressions designed to raise your working numbers safely on squat racks and bench stations.",
    focus: ["Max Force", "Barbell Form", "Core Stability"],
    intensity: 5,
  },
  {
    id: "body-transformation",
    name: "Body Transformation",
    icon: Sparkles,
    tagline: "12-week total recomposition",
    description:
      "A complete 3-month commitment pairing disciplined weight training, consistency tracking, and steady body-composition improvements.",
    focus: ["Recomposition", "12-Week Plan", "Quarterly Track"],
    intensity: 4,
  },
  {
    id: "personal-training",
    name: "Personal Training",
    icon: UserCheck,
    tagline: "1-on-1 floor guidance",
    description:
      "Dedicated workout planning, form correction, and tempo pacing tailored around your body type, schedule, and fitness goals.",
    focus: ["Custom Split", "Form Checks", "Accountability"],
    intensity: 4,
  },
  {
    id: "cardio-fitness",
    name: "Cardio & Fitness",
    icon: HeartPulse,
    tagline: "Stamina & heart health",
    description:
      "Treadmill conditioning, athletic endurance drills, and mobility warm-ups to keep your lungs strong and energy levels high.",
    focus: ["Endurance", "Heart Health", "Daily Energy"],
    intensity: 3,
  },
  {
    id: "beginner-training",
    name: "Beginner Training",
    icon: Activity,
    tagline: "Start confident from Day 1",
    description:
      "Friendly step-by-step introduction to every machine, dumbbell, and barbell movement in Urdu or English—zero intimidation.",
    focus: ["Machine Basics", "Safe Technique", "Urdu & English"],
    intensity: 2,
  },
];

function IntensityBars({ value }: { value: number }) {
  return (
    <span className="flex items-end gap-0.5" role="img" aria-label={`Intensity ${value} of 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span
          key={i}
          className={`w-1.5 rounded-sm transition-colors ${
            i < value ? "bg-electric shadow-[0_0_8px_rgba(0,163,255,0.6)]" : "bg-bone/15"
          }`}
          style={{ height: `${6 + i * 3}px` }}
        />
      ))}
    </span>
  );
}

export function ProgramsZone() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);
  const { openBooking } = useBooking();
  const [selected, setSelected] = useState<string>(PROGRAMS[0]!.id);
  const uid = useId();

  return (
    <section
      ref={root}
      id="zone-programs"
      data-zone="2"
      aria-labelledby="programs-title"
      className="relative px-5 py-28 md:px-10 md:py-36 lg:px-16"
    >
      <div className="mx-auto max-w-[1600px] lg:pr-24">
        <ZoneHeader
          number="03"
          kicker="Training Programs"
          id="programs-title"
          title={
            <>
              Programs for <br />
              <span className="text-electric drop-shadow-[0_0_24px_rgba(0,163,255,0.45)]">
                every goal.
              </span>
            </>
          }
        >
          <p>
            Whether you are stepping into a gym for the very first time or pushing for heavy personal bests, pick a
            training track built for Pakistani lifters.
          </p>
        </ZoneHeader>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {PROGRAMS.map((p, i) => {
            const Icon = p.icon;
            const isOpen = selected === p.id;
            const panelId = `${uid}-${p.id}`;
            return (
              <article
                key={p.id}
                data-reveal
                data-reveal-delay={i * 0.05}
                className={`glass rounded-2xl transition-all duration-300 ${
                  isOpen
                    ? "neon-card-active bg-navy/85"
                    : "hover:border-electric/40"
                }`}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setSelected(p.id)}
                    className="flex w-full items-start justify-between gap-4 p-5 text-left"
                  >
                    <span>
                      <span className="flex items-center gap-2.5">
                        <Icon
                          className={`size-5 ${isOpen ? "text-electric-soft" : "text-ash"}`}
                          aria-hidden="true"
                        />
                        <span className="font-display text-2xl font-extrabold uppercase tracking-wide text-bone">
                          {p.name}
                        </span>
                      </span>
                      <span className="mt-1 block text-sm text-ash">{p.tagline}</span>
                    </span>
                    <IntensityBars value={p.intensity} />
                  </button>
                </h3>
                <div
                  id={panelId}
                  className={`grid transition-[grid-template-rows] duration-400 ease-[var(--ease-forge)] ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden" inert={!isOpen}>
                    <div className="border-t border-electric/15 px-5 pb-5 pt-4">
                      <p className="text-sm leading-relaxed text-bone/85">{p.description}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {p.focus.map((f) => (
                          <span
                            key={f}
                            className="rounded-full border border-electric/30 bg-electric/10 px-3 py-1 text-xs text-electric-soft"
                          >
                            {f}
                          </span>
                        ))}
                      </div>
                      <div className="mt-4 flex justify-end">
                        <button
                          type="button"
                          onClick={() =>
                            openBooking({ visitType: "membership", defaultGoal: p.name })
                          }
                          className="text-sm font-semibold text-electric-soft underline-offset-4 hover:underline"
                        >
                          Enquire for {p.name} →
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Open Floor Hours Banner */}
        <div
          data-reveal
          className="glass mt-8 flex flex-col justify-between gap-5 rounded-2xl p-6 sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-3.5">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-electric/15 text-electric-soft ring-1 ring-electric/35">
              <Clock className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-2xl font-extrabold uppercase tracking-wide text-bone">
                Flexible Training Hours
              </h3>
              <p className="text-sm text-ash">
                Early-morning strength sessions or late-night post-work workouts—train on your schedule.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-4 sm:justify-end">
            {GYM_CONFIG.timings.regular.map((t) => (
              <div key={t.days} className="rounded-xl border border-electric/20 bg-navy/70 px-4 py-2.5">
                <span className="hud-label block text-[10px] text-electric-soft">{t.days}</span>
                <span className="font-mono text-sm font-medium text-bone">{t.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
