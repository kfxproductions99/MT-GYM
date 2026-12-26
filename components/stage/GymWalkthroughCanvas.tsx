"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useState, type ReactNode } from "react";
import { useScrollEngine } from "@/components/providers/LenisProvider";
import { useIsLowPower } from "@/lib/useMediaQuery";
import { ZONES } from "@/lib/zones";

const StageCanvas = dynamic(() => import("./StageCanvas"), { ssr: false });

/**
 * Instant CSS backdrops per stage stop (deep black, midnight navy, electric-blue
 * glow + local MT GYM photography). Zero loading screens.
 */
const STAGE_BACKDROPS = [
  "linear-gradient(180deg, rgba(6,8,15,0.45), rgba(6,8,15,0.75)), url(/gym/mt-hero.jpg) center / cover no-repeat, #06080f",
  "linear-gradient(180deg, rgba(6,8,15,0.5), rgba(8,14,28,0.82)), url(/gym/gallery-floor.jpg) center / cover no-repeat, #06080f",
  "radial-gradient(ellipse 75% 55% at 65% 75%, rgba(0,163,255,0.22), transparent 70%), radial-gradient(ellipse 50% 40% at 20% 25%, rgba(0,87,255,0.24), transparent 70%), #070b16",
  "radial-gradient(ellipse 55% 50% at 30% 55%, rgba(0,163,255,0.24), transparent 70%), radial-gradient(ellipse 45% 45% at 78% 60%, rgba(56,189,248,0.16), transparent 70%), #060a14",
  "radial-gradient(circle at 50% 45%, rgba(0,163,255,0.32) 0%, rgba(12,20,38,0.6) 45%, #06080f 80%)",
];

function hasWebGL(): boolean {
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl2") ?? c.getContext("webgl"));
  } catch {
    return false;
  }
}

class StageErrorBoundary extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function GymWalkthroughCanvas() {
  const { activeZone, reducedMotion } = useScrollEngine();
  const lowPower = useIsLowPower();
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const [ready, setReady] = useState(false);

  const [snapZone, setSnapZone] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    setWebgl(hasWebGL());
  }, []);

  useEffect(() => {
    if (!reducedMotion || activeZone === snapZone) return;
    setFading(true);
    const id = window.setTimeout(() => {
      setSnapZone(activeZone);
      setFading(false);
    }, 260);
    return () => window.clearTimeout(id);
  }, [activeZone, reducedMotion, snapZone]);

  const showCanvas = webgl === true;
  const activeMeta = ZONES[reducedMotion ? snapZone : activeZone] ?? ZONES[0]!;
  const backdropStage = activeMeta.stageIndex;

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {STAGE_BACKDROPS.map((bg, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-700 ease-out"
          style={{ background: bg, opacity: backdropStage === i ? 1 : 0 }}
        />
      ))}

      {showCanvas && (
        <div
          className="absolute inset-0 transition-opacity duration-[900ms] ease-out"
          style={{ opacity: ready ? 1 : 0 }}
        >
          <StageErrorBoundary onError={() => setWebgl(false)}>
            <StageCanvas
              snapZone={reducedMotion ? snapZone : null}
              lowPower={lowPower}
              onReady={() => setReady(true)}
            />
          </StageErrorBoundary>
        </div>
      )}

      <div
        className="absolute inset-0 bg-charcoal transition-opacity duration-300"
        style={{ opacity: fading ? 1 : 0 }}
      />

      {/* Ambient electric-blue atmospheric glow & legibility scrims */}
      <div className="stage-vignette absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/88 via-charcoal/45 to-transparent md:via-charcoal/25" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-charcoal/90 to-transparent" />
    </div>
  );
}
