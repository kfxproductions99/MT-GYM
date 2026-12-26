"use client";

import { MessageCircle } from "lucide-react";
import { useWhatsApp } from "./WhatsAppProvider";
import { GYM_CONFIG } from "@/lib/gymConfig";

export function FloatingWhatsApp() {
  const { openWhatsApp } = useWhatsApp();

  return (
    <button
      type="button"
      onClick={() =>
        openWhatsApp({
          title: "MT GYM WhatsApp Enquiry",
          message: GYM_CONFIG.contact.defaultWhatsAppMessage,
        })
      }
      aria-label="WhatsApp Enquiry — MT GYM"
      className="group fixed bottom-20 right-4 z-40 flex items-center gap-2.5 rounded-full border border-electric/60 bg-navy/95 px-4 py-3 text-bone shadow-[0_0_28px_-4px_rgba(0,163,255,0.75)] backdrop-blur-md transition duration-300 hover:scale-105 hover:border-electric-soft hover:shadow-[0_0_36px_rgba(56,189,248,0.85)] md:bottom-7 md:right-7"
    >
      <span className="relative grid size-8 place-items-center rounded-full bg-electric text-charcoal">
        <span
          className="absolute inset-0 animate-ping rounded-full bg-electric/60 motion-reduce:hidden"
          aria-hidden="true"
        />
        <MessageCircle className="relative size-4" strokeWidth={2.4} aria-hidden="true" />
      </span>
      <span className="hidden pr-1 text-left leading-tight sm:block">
        <span className="block font-mono text-[10px] uppercase tracking-wider text-electric-soft">
          WhatsApp
        </span>
        <span className="block text-xs font-semibold text-bone">Ask About Plans</span>
      </span>
    </button>
  );
}
