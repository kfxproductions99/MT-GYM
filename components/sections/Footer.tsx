"use client";

import { MapPin, MessageCircle, Phone } from "lucide-react";
import { useScrollEngine } from "@/components/providers/LenisProvider";
import { MTWordmark } from "@/components/ui/MTLogo";
import { useWhatsApp } from "@/components/whatsapp/WhatsAppProvider";
import { GYM_CONFIG } from "@/lib/gymConfig";

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function Footer() {
  const { scrollToZone } = useScrollEngine();
  const { openWhatsApp } = useWhatsApp();
  const { instagramUrl, facebookUrl } = GYM_CONFIG.contact.social;

  return (
    <footer className="relative z-10 border-t border-electric/15 bg-black/95 px-5 pb-36 pt-14 md:px-10 md:pb-24 lg:px-16">
      <div className="mx-auto max-w-[1600px] lg:pr-24">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand & Description */}
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => scrollToZone(0)}
              className="text-left transition hover:opacity-90"
              aria-label="Back to MT GYM top"
            >
              <MTWordmark />
            </button>
            <p className="max-w-md text-sm leading-relaxed text-ash">{GYM_CONFIG.brand.shortDescription}</p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() =>
                  openWhatsApp({
                    title: "MT GYM WhatsApp",
                    message: GYM_CONFIG.contact.defaultWhatsAppMessage,
                  })
                }
                aria-label="Chat with MT GYM on WhatsApp"
                className="inline-flex items-center gap-2 rounded-full border border-electric/40 bg-navy px-4 py-2 text-xs font-semibold text-bone transition hover:border-electric hover:bg-electric/15"
              >
                <MessageCircle className="size-4 text-electric-soft" aria-hidden="true" />
                WhatsApp Enquiry
              </button>

              {instagramUrl && (
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="MT GYM Instagram"
                  className="grid size-9 place-items-center rounded-full border border-bone/15 text-ash transition hover:border-electric hover:text-electric-soft"
                >
                  <InstagramIcon />
                </a>
              )}

              {facebookUrl && (
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="MT GYM Facebook"
                  className="grid size-9 place-items-center rounded-full border border-bone/15 text-ash transition hover:border-electric hover:text-electric-soft"
                >
                  <FacebookIcon />
                </a>
              )}
            </div>
          </div>

          {/* Contact & Location */}
          <div className="space-y-3 text-sm">
            <p className="hud-label text-electric-soft">Location &amp; Contact</p>
            <p className="flex items-start gap-2.5 text-bone/90">
              <MapPin className="mt-0.5 size-4 shrink-0 text-electric-soft" aria-hidden="true" />
              <span>
                {GYM_CONFIG.contact.addressLine1}, {GYM_CONFIG.contact.addressLine2}
                {GYM_CONFIG.contact.isDemo && (
                  <span className="ml-2 rounded bg-electric/15 px-1.5 py-0.5 font-mono text-[10px] text-electric-soft">
                    DEMO
                  </span>
                )}
              </span>
            </p>
            <p className="flex items-center gap-2.5 text-bone/90">
              <Phone className="size-4 shrink-0 text-electric-soft" aria-hidden="true" />
              <a
                href={`tel:${GYM_CONFIG.contact.phoneHref}`}
                className="font-mono transition hover:text-electric-soft"
              >
                {GYM_CONFIG.contact.phoneDisplay}
              </a>
            </p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${GYM_CONFIG.contact.mapQuery}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-xs font-semibold text-electric-soft underline-offset-4 hover:underline"
            >
              View on Google Maps →
            </a>
          </div>

          {/* Quick Navigation */}
          <div className="space-y-3 text-sm">
            <p className="hud-label text-electric-soft">Explore MT GYM</p>
            <ul className="grid grid-cols-2 gap-2 text-ash">
              {[
                { label: "Home", idx: 0 },
                { label: "Training Floor", idx: 1 },
                { label: "Programs", idx: 2 },
                { label: "Why MT GYM", idx: 3 },
                { label: "Membership", idx: 4 },
                { label: "Gallery", idx: 5 },
                { label: "Pakistani Club", idx: 6 },
                { label: "Contact", idx: 7 },
              ].map((link) => (
                <li key={link.idx}>
                  <button
                    type="button"
                    onClick={() => scrollToZone(link.idx)}
                    className="transition hover:text-electric-soft"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-bone/10 pt-6 text-xs text-ash sm:flex-row sm:items-center sm:justify-between md:pr-44">
          <p>{GYM_CONFIG.brand.copyright}</p>
          <p className="font-mono uppercase tracking-widest text-ash/80">
            MT GYM · Build Your Stronger Self
          </p>
        </div>
      </div>
    </footer>
  );
}
