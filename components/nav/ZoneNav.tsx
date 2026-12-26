"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useBooking } from "@/components/booking/BookingProvider";
import { useScrollEngine } from "@/components/providers/LenisProvider";
import { MTWordmark } from "@/components/ui/MTLogo";
import { ZONES } from "@/lib/zones";

gsap.registerPlugin(ScrollTrigger);

/**
 * Fixed navigation chrome: top header bar (MT GYM wordmark + quick mobile menu + CTA),
 * desktop 8-zone progress rail, and mobile sticky Join Now CTA.
 */
export function ZoneNav() {
  const { activeZone, scrollToZone } = useScrollEngine();
  const { openBooking } = useBooking();
  const railFill = useRef<HTMLDivElement>(null);
  const stripFill = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        if (railFill.current) railFill.current.style.transform = `scaleY(${self.progress})`;
        if (stripFill.current) stripFill.current.style.transform = `scaleX(${self.progress})`;
      },
    });
    return () => st.kill();
  }, []);

  const current = ZONES[activeZone] ?? ZONES[0]!;

  const handleJump = (index: number) => {
    setMenuOpen(false);
    scrollToZone(index);
  };

  return (
    <>
      <a
        href="#zone-floor"
        className="neon-btn fixed left-4 top-4 z-[60] -translate-y-24 rounded-full px-4 py-2 font-semibold focus:translate-y-0"
      >
        Skip to content
      </a>

      <header className="fixed inset-x-0 top-0 z-50 border-b border-electric/10 bg-charcoal/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-5 py-3.5 md:px-10 md:py-4">
          <button
            type="button"
            onClick={() => handleJump(0)}
            className="text-bone transition hover:opacity-90"
            aria-label="MT GYM, back to top"
          >
            <MTWordmark />
          </button>

          <nav aria-label="Primary quick links" className="hidden items-center gap-6 xl:flex">
            {[
              { label: "Training Floor", idx: 1 },
              { label: "Programs", idx: 2 },
              { label: "Membership", idx: 4 },
              { label: "Gallery", idx: 5 },
              { label: "Contact", idx: 7 },
            ].map((item) => (
              <button
                key={item.idx}
                type="button"
                onClick={() => handleJump(item.idx)}
                className={`text-sm font-medium transition ${
                  activeZone === item.idx
                    ? "text-electric-soft drop-shadow-[0_0_8px_rgba(0,163,255,0.65)]"
                    : "text-ash hover:text-bone"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <p className="hud-label hidden text-ash sm:block xl:hidden" aria-live="polite">
              <span className="text-electric-soft">{current.number}</span> {current.label}
            </p>

            <button
              type="button"
              onClick={() => openBooking({ visitType: "membership" })}
              className="neon-btn hidden rounded-full px-5 py-2.5 text-sm font-semibold md:inline-flex"
            >
              Join MT GYM
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="grid size-10 place-items-center rounded-full border border-electric/25 bg-navy/80 text-bone transition hover:border-electric md:hidden"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {/* Mobile progress strip */}
        <div className="relative h-0.5 overflow-hidden bg-bone/10 md:hidden">
          <div ref={stripFill} className="absolute inset-0 origin-left scale-x-0 bg-electric shadow-[0_0_10px_#00a3ff]" />
        </div>

        {/* Mobile drawer */}
        {menuOpen && (
          <div className="border-t border-electric/15 bg-charcoal/95 px-5 py-5 backdrop-blur-xl md:hidden">
            <div className="grid grid-cols-2 gap-2.5">
              {ZONES.map((z) => {
                const active = z.index === activeZone;
                return (
                  <button
                    key={z.id}
                    type="button"
                    onClick={() => handleJump(z.index)}
                    className={`flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${
                      active
                        ? "border-electric bg-electric/15 text-bone"
                        : "border-bone/10 bg-navy/60 text-ash hover:text-bone"
                    }`}
                  >
                    <span className="font-mono text-xs text-electric-soft">{z.number}</span>
                    <span className="truncate font-medium">{z.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* Desktop 8-zone rail */}
      <nav
        aria-label="MT GYM sections"
        className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 md:block lg:right-8"
      >
        <div className="relative flex flex-col gap-4 pr-5">
          <div className="absolute right-0 top-1 bottom-1 w-px bg-bone/15">
            <div
              ref={railFill}
              className="absolute inset-0 origin-top scale-y-0 bg-electric shadow-[0_0_10px_#00a3ff]"
            />
          </div>
          {ZONES.map((z) => {
            const active = z.index === activeZone;
            return (
              <button
                key={z.id}
                type="button"
                onClick={() => scrollToZone(z.index)}
                aria-current={active ? "step" : undefined}
                aria-label={`${z.number} ${z.label}`}
                className="group relative flex items-center justify-end gap-3 text-right"
              >
                <span
                  className="hud-label translate-x-2 rounded-full border border-electric/30 bg-charcoal/90 px-2.5 py-0.5 text-bone opacity-0 backdrop-blur transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                >
                  {z.label}
                </span>
                <span
                  className={`font-mono text-xs transition-colors ${
                    active ? "text-electric-soft" : "text-ash group-hover:text-bone"
                  }`}
                >
                  {z.number}
                </span>
                <span
                  className={`absolute -right-5 size-2 translate-x-1/2 rounded-full transition-all duration-300 ${
                    active ? "scale-110 bg-electric shadow-[0_0_12px_#00a3ff]" : "scale-50 bg-bone/35"
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
      </nav>

      {/* Mobile sticky CTA */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-electric/15 bg-charcoal/85 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
        <button
          type="button"
          onClick={() => openBooking({ visitType: "membership" })}
          className="neon-btn w-full rounded-full py-3 font-semibold"
        >
          Join MT GYM — From Rs. 1,500
        </button>
      </div>
    </>
  );
}
