"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useEffect, type RefObject } from "react";
import { useScrollEngine } from "@/components/providers/LenisProvider";

gsap.registerPlugin(ScrollTrigger);

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Scroll-triggered reveal for `[data-reveal]` elements.
 * Plays once cleanly as elements enter the viewport so fast scrolling or
 * section jumps never leave cards stuck at low opacity.
 */
export function useReveal(scope: RefObject<HTMLElement | null>): void {
  const { reducedMotion } = useScrollEngine();

  useIsoLayoutEffect(() => {
    const root = scope.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>("[data-reveal]", root);
      items.forEach((el) => {
        const delay = Math.min(Number(el.dataset.revealDelay ?? 0), 0.25);
        gsap.fromTo(
          el,
          reducedMotion ? { autoAlpha: 0 } : { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: reducedMotion ? 0.35 : 0.65,
            delay,
            ease: "expo.out",
            scrollTrigger: {
              trigger: el,
              start: "top 95%",
              once: true,
            },
          },
        );
      });
    }, root);

    return () => ctx.revert();
  }, [scope, reducedMotion]);
}
