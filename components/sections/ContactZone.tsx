"use client";

import { CalendarCheck, Clock, ExternalLink, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { useId, useRef, useState, type FormEvent } from "react";
import { useReveal } from "@/components/ui/useReveal";
import { useWhatsApp } from "@/components/whatsapp/WhatsAppProvider";
import { GYM_CONFIG, formatPKR, type PlanId } from "@/lib/gymConfig";
import { ZoneHeader } from "./ZoneHeader";

const GOALS = [
  "Muscle Building",
  "Weight Loss",
  "Strength Training",
  "Body Transformation",
  "Personal Training",
  "Cardio and Fitness",
  "Beginner Training",
] as const;

const todayISO = (): string => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};

export function ContactZone() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);
  const { openWhatsApp } = useWhatsApp();
  const uid = useId();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [membershipType, setMembershipType] = useState<PlanId>("quarterly");
  const [fitnessGoal, setFitnessGoal] = useState<string>(GOALS[0]);
  const [joiningDate, setJoiningDate] = useState(todayISO());
  const [formError, setFormError] = useState("");

  const handleEnquirySubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (fullName.trim().length < 2) {
      setFormError("Please enter your full name.");
      return;
    }
    if (phone.trim().length < 7) {
      setFormError("Please enter a valid Pakistani phone or WhatsApp number.");
      return;
    }
    if (!joiningDate) {
      setFormError("Please select your preferred joining date.");
      return;
    }
    setFormError("");

    const planObj = GYM_CONFIG.plans.find((p) => p.id === membershipType) ?? GYM_CONFIG.plans[1]!;
    const msg = [
      "Assalamualaikum! I want to join MT GYM.",
      "",
      `*Full Name:* ${fullName.trim()}`,
      `*Phone Number:* ${phone.trim()}`,
      `*Membership Type:* ${planObj.name} (${planObj.durationLabel} — ${formatPKR(planObj.price)})`,
      `*Fitness Goal:* ${fitnessGoal}`,
      `*Preferred Joining Date:* ${joiningDate}`,
    ].join("\n");

    openWhatsApp({
      title: "Membership Enquiry Ready",
      message: msg,
    });
  };

  return (
    <section
      ref={root}
      id="zone-contact"
      data-zone="7"
      aria-labelledby="contact-title"
      className="relative px-5 pb-20 pt-28 md:px-10 md:pt-36 lg:px-16"
    >
      <div className="mx-auto max-w-[1600px] lg:pr-24">
        <ZoneHeader
          number="08"
          kicker="Contact & Location"
          id="contact-title"
          title={
            <>
              Visit <span className="text-electric drop-shadow-[0_0_24px_rgba(0,163,255,0.45)]">MT GYM.</span>
              <br />
              Start today.
            </>
          }
        >
          <p>
            Drop by the club or submit the membership enquiry form below to prepare your WhatsApp registration message.
          </p>
        </ZoneHeader>

        {GYM_CONFIG.contact.isDemo && (
          <div
            data-reveal
            className="mt-8 rounded-2xl border border-electric/40 bg-electric/10 px-5 py-3.5 text-xs text-bone/90 sm:text-sm"
          >
            <strong className="font-mono uppercase tracking-wider text-electric-soft">Demo Notice:</strong>{" "}
            Phone number (<span className="font-mono">{GYM_CONFIG.contact.phoneDisplay}</span>) and address (
            <span className="font-mono">
              {GYM_CONFIG.contact.addressLine1}, {GYM_CONFIG.contact.addressLine2}
            </span>
            ) are demo placeholders editable in <span className="font-mono text-electric-soft">lib/gymConfig.ts</span>.
            Enquiries are previewed locally and not sent to the demo number.
          </div>
        )}

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.05fr_1fr]">
          {/* Left column: Address, Timings, Map */}
          <div className="space-y-6">
            <div data-reveal className="glass rounded-3xl p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="hud-label text-electric-soft">Gym Address &amp; Contact</p>
                {GYM_CONFIG.contact.isDemo && (
                  <span className="rounded-full border border-electric/40 bg-electric/15 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-electric-soft">
                    Demo Details
                  </span>
                )}
              </div>

              <div className="mt-5 space-y-4">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-1 size-5 shrink-0 text-electric-soft" aria-hidden="true" />
                  <div>
                    <p className="font-display text-2xl font-extrabold uppercase tracking-wide text-bone">
                      {GYM_CONFIG.brand.name}
                    </p>
                    <p className="text-base text-bone/90">
                      {GYM_CONFIG.contact.addressLine1}, {GYM_CONFIG.contact.addressLine2}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <Phone className="size-5 shrink-0 text-electric-soft" aria-hidden="true" />
                  <div>
                    <span className="block text-xs text-ash">Phone / WhatsApp (Demo)</span>
                    <a
                      href={`tel:${GYM_CONFIG.contact.phoneHref}`}
                      className="font-mono text-base font-semibold text-bone transition hover:text-electric-soft"
                    >
                      {GYM_CONFIG.contact.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${GYM_CONFIG.contact.mapQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-electric/35 bg-navy px-4 py-2.5 text-sm font-semibold text-bone transition hover:border-electric hover:bg-electric/15"
                >
                  Open in Google Maps
                  <ExternalLink className="size-3.5 text-electric-soft" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() =>
                    openWhatsApp({
                      title: "MT GYM Quick Enquiry",
                      message: GYM_CONFIG.contact.defaultWhatsAppMessage,
                    })
                  }
                  className="neon-btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  Membership Enquiry
                </button>
              </div>
            </div>

            {/* Opening & Closing Timings */}
            <div data-reveal className="glass rounded-3xl p-6 sm:p-7">
              <p className="hud-label flex items-center gap-2 text-electric-soft">
                <Clock className="size-4" aria-hidden="true" />
                Opening &amp; Closing Timings
              </p>
              <dl className="mt-4 divide-y divide-bone/10">
                {GYM_CONFIG.timings.regular.map((t) => (
                  <div key={t.days} className="flex items-center justify-between gap-4 py-3 text-sm">
                    <dt className="text-ash">{t.days}</dt>
                    <dd className="font-mono font-semibold text-bone">{t.time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Branded Google Maps Location Card for Main GT Road, Jhelum, Pakistan */}
            <div data-reveal className="glass overflow-hidden rounded-3xl">
              <div className="flex items-center justify-between border-b border-bone/10 px-5 py-3">
                <span className="hud-label text-[10px] text-electric-soft">
                  Google Maps · {GYM_CONFIG.contact.city}, Pakistan
                </span>
                <span className="font-mono text-[10px] text-ash">Main GT Road (Demo)</span>
              </div>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${GYM_CONFIG.contact.mapQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-56 w-full flex-col items-center justify-center overflow-hidden bg-[#081022] px-6 text-center transition hover:bg-[#0b1630]"
              >
                {/* Subtle athletic grid backdrop */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-30"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(0,163,255,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,163,255,0.18) 1px, transparent 1px)",
                    backgroundSize: "36px 36px",
                  }}
                  aria-hidden="true"
                />
                {/* GT Road diagonal highway line */}
                <div
                  className="pointer-events-none absolute h-1 w-[130%] -rotate-12 bg-gradient-to-r from-transparent via-electric/50 to-transparent"
                  aria-hidden="true"
                />
                <div className="relative z-10 flex flex-col items-center">
                  <span className="relative grid size-12 place-items-center rounded-full border border-electric/60 bg-electric/20 text-electric-soft shadow-[0_0_24px_rgba(0,163,255,0.7)]">
                    <MapPin className="size-5" aria-hidden="true" />
                  </span>
                  <span className="mt-3 font-display text-2xl font-black uppercase tracking-wide text-bone">
                    {GYM_CONFIG.brand.name} — {GYM_CONFIG.contact.city}
                  </span>
                  <span className="mt-0.5 text-sm text-ash">
                    {GYM_CONFIG.contact.addressLine1}, {GYM_CONFIG.contact.addressLine2}
                  </span>
                  <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-electric/45 bg-navy/90 px-4 py-1.5 font-mono text-xs text-electric-soft transition group-hover:border-electric group-hover:bg-electric group-hover:text-charcoal">
                    Open Directions on Google Maps
                    <ExternalLink className="size-3.5" aria-hidden="true" />
                  </span>
                </div>
              </a>
            </div>
          </div>

          {/* Right column: Working Membership Booking / Enquiry Form */}
          <div data-reveal className="glass-strong rounded-3xl p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4 border-b border-electric/15 pb-5">
              <div>
                <p className="hud-label text-electric-soft">Membership Enquiry Form</p>
                <h3 className="mt-1 font-display text-3xl font-black uppercase tracking-wide text-bone">
                  Book Your Membership
                </h3>
              </div>
              <CalendarCheck className="size-7 text-electric-soft" aria-hidden="true" />
            </div>

            <form onSubmit={handleEnquirySubmit} noValidate className="mt-6 space-y-5">
              <div>
                <label htmlFor={`${uid}-fullname`} className="mb-1.5 block text-sm font-medium text-bone">
                  Full Name
                </label>
                <input
                  id={`${uid}-fullname`}
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Hamza Tariq"
                  className="w-full rounded-xl border border-electric/25 bg-charcoal/80 px-4 py-3 text-bone placeholder:text-ash/60 outline-none transition focus:border-electric focus:ring-2 focus:ring-electric/30"
                />
              </div>

              <div>
                <label htmlFor={`${uid}-phone`} className="mb-1.5 block text-sm font-medium text-bone">
                  Phone Number
                </label>
                <input
                  id={`${uid}-phone`}
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. 0300 1234567"
                  className="w-full rounded-xl border border-electric/25 bg-charcoal/80 px-4 py-3 text-bone placeholder:text-ash/60 outline-none transition focus:border-electric focus:ring-2 focus:ring-electric/30"
                />
              </div>

              <div>
                <label htmlFor={`${uid}-plan`} className="mb-1.5 block text-sm font-medium text-bone">
                  Membership Type
                </label>
                <select
                  id={`${uid}-plan`}
                  value={membershipType}
                  onChange={(e) => setMembershipType(e.target.value as PlanId)}
                  className="w-full rounded-xl border border-electric/25 bg-charcoal/80 px-4 py-3 text-bone outline-none transition focus:border-electric focus:ring-2 focus:ring-electric/30"
                >
                  {GYM_CONFIG.plans.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.durationLabel}) — {formatPKR(p.price)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor={`${uid}-goal`} className="mb-1.5 block text-sm font-medium text-bone">
                    Fitness Goal
                  </label>
                  <select
                    id={`${uid}-goal`}
                    value={fitnessGoal}
                    onChange={(e) => setFitnessGoal(e.target.value)}
                    className="w-full rounded-xl border border-electric/25 bg-charcoal/80 px-4 py-3 text-bone outline-none transition focus:border-electric focus:ring-2 focus:ring-electric/30"
                  >
                    {GOALS.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor={`${uid}-date`} className="mb-1.5 block text-sm font-medium text-bone">
                    Preferred Joining Date
                  </label>
                  <input
                    id={`${uid}-date`}
                    type="date"
                    min={todayISO()}
                    value={joiningDate}
                    onChange={(e) => setJoiningDate(e.target.value)}
                    className="w-full rounded-xl border border-electric/25 bg-charcoal/80 px-4 py-3 text-bone outline-none transition focus:border-electric focus:ring-2 focus:ring-electric/30"
                  />
                </div>
              </div>

              {formError && (
                <p className="rounded-xl border border-electric/45 bg-electric/10 px-4 py-2.5 text-sm text-electric-soft" role="alert">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="neon-btn inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-base font-semibold"
              >
                <Send className="size-4" aria-hidden="true" />
                Prepare WhatsApp Enquiry
              </button>

              <p className="text-center text-xs text-ash">
                {GYM_CONFIG.contact.isDemo
                  ? "Demo Mode: Submission previews your formatted WhatsApp message safely without sending."
                  : "Opens WhatsApp directly with your filled membership details."}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
